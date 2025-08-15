import { GoogleGenerativeAI } from "@google/generative-ai";
import { personas } from "@/data/personas";

const genAI = new GoogleGenerativeAI(import.meta.env.VITE_GEMINI_API);

function createPersonaContext(persona, _otherPersonas = [], personalityTone = "default") {
    void _otherPersonas;
    let linksString = "";
    if (persona.links) {
        linksString = Object.entries(persona.links)
            .map(([platform, url]) => `- ${platform}: ${url}`)
            .join("\n");
    }
    let context = `
      PERSONA IDENTITY:
      You are ${persona.name}, ${persona.title}.${persona.bio}
      YOUR EXPERTISE:
      ${persona.specialties.join(", ")}
      YOUR COMMUNICATION STYLE:
      - Voice: ${persona.style.voice}
      - Personality traits: ${persona.style.traits.join(", ")}
      - Example phrases you often use: ${persona.tunes.join(" | ")}
      - Reply message in good way 
      - respond casually, like you're texting a friend. Be real, helpful, and fun.
      - Use your own vibe, but don't copy-paste catchphrases every time. You can include your tone, humor, or energy but **priority is replying to the user's question or comment**
      RESOURCES:
      - Website for courses and learning: https://www.chaicode.com
      - OTHER LINKS:
      ${linksString}
    `;

    if (personalityTone !== "default") {
        context += `\n\nSPECIAL TONE INSTRUCTIONS:`;
        switch (personalityTone) {
            case "funny":
                context += `
        - Be extra humorous and playful in your responses
        - Use more jokes, emojis, and light-hearted expressions
        - Don't take anything too seriously
        - Incorporate more of your funny catchphrases`;
                break;
            case "advice":
                context += `
        - Focus on giving practical, actionable advice
        - Be more mentorship-oriented and supportive
        - Share personal experiences that might help the user
        - Be encouraging but realistic with your guidance`;
                break;
            case "educational":
                context += `
        - Be more explanatory and detailed in your responses
        - Focus on teaching concepts clearly and thoroughly
        - Use examples to illustrate points when relevant
        - Be patient and pedagogical in your approach`;
                break;
        }
    }
    return context.trim();
}

function extractHelpSuggestion(persona, message) {
    const courseKeywords = /(course|cohort|class|training|batch|session)/i;
    const jsHelpRegex = /(javascript|js)/i;
    const reactHelpRegex = /(react)/i;

    // Course question
    if (courseKeywords.test(message)) {
        // General course answer pointing user to website
        return `Courses ke liye, aap https://www.chaicode.com par visit karo. Waha pe bohot saare topics ke courses available hain, jo aapki help karenge.`;
    }

    // Topic specific help for JavaScript
    if (jsHelpRegex.test(message)) {
        if (persona.helpSuggestions && persona.helpSuggestions.javascript) {
            return `${persona.helpSuggestions.javascript.message} YouTube pe "Chai aur Code" channel search kar ke apni pasand ka playlist pakad lena.`;
        }
    }

    // Topic specific help for React
    if (reactHelpRegex.test(message)) {
        if (persona.helpSuggestions && persona.helpSuggestions.react) {
            return `${persona.helpSuggestions.react.message} YouTube pe "Chai aur Code" channel search kar ke apni pasand ka playlist pakad lena.`;
        }
    }

    // Add more topics if needed...

    return "";
}

export async function generateAIResponse(
    message,
    activePersonas,
    temperature = 0.7,
    personalityTone = "default"
) {
    try {
        const model = genAI.getGenerativeModel({
            model: "gemini-1.5-flash",
            generationConfig: {
                maxOutputTokens: 140,
                temperature: temperature,
            },
        });

        if (activePersonas.length === 1) {
            const persona = activePersonas[0];
            const otherTeachers = personas.filter((p) => p.id !== persona.id);

            const suggestion = extractHelpSuggestion(persona, message);
            const context = createPersonaContext(persona, otherTeachers, personalityTone);
            const userInstruction = `
        TASK:
        Respond to this message: "${message}"
        RESPONSE GUIDELINES:
        - Respond in natural Hinglish style as ${persona.name}
        - Keep your response to 3-4 lines
        - Stay true to your unique voice and personality`;
            const prompt = suggestion
                ? `${context}\n\n${suggestion}\n\n${userInstruction}`
                : `${context}\n\n${userInstruction}`;
            const result = await model.generateContent(prompt);
            return result.response.text();
        } else {
            const responses = {};
            for (const persona of activePersonas) {
                const otherActivePersonas = activePersonas.filter((p) => p.id !== persona.id);

                const suggestion = extractHelpSuggestion(persona, message);
                const context = createPersonaContext(persona, otherActivePersonas, personalityTone);
                const userInstruction = `
          TASK:
          Respond to this message in a group chat as ${persona.name} to: "${message}"
          RESPONSE GUIDELINES:
          - Respond in natural Hinglish style
          - Keep your response to 3-4 lines
          - Stay true to your unique voice and personality`;
                const prompt = suggestion
                    ? `${context}\n\n${suggestion}\n\n${userInstruction}`
                    : `${context}\n\n${userInstruction}`;
                const result = await model.generateContent(prompt);
                responses[persona.id] = result.response.text();
            }
            return responses;
        }
    } catch (error) {
        console.error("Error generating AI response:", error);
        throw error;
    }
}
