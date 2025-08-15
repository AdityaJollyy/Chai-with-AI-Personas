import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Send, Settings, ArrowLeft } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Slider } from "@/components/ui/slider";
import { Avatar } from "@/components/ui/avatar";
import PersonaCard from "@/components/PersonaCard";
import MessageBubble from "@/components/MessageBubble";
import { personas } from "@/data/personas";
import { generateAIResponse } from "@/utils/aiResponse";

const Index = () => {
    const [activePersonas, setActivePersonas] = useState([]);
    const [messages, setMessages] = useState([]);
    const [inputMessage, setInputMessage] = useState("");
    const [isSelectionView, setIsSelectionView] = useState(true);
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef(null);
    const [temperature, setTemperature] = useState(0.7);
    const [personalityTone, setPersonalityTone] = useState("default");

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages]);

    const addMessage = (content, sender) => {
        setMessages((prev) => [
            ...prev,
            {
                id: Date.now().toString(),
                content,
                sender,
                timestamp: new Date(),
            },
        ]);
    };

    const handlePersonaSelect = (persona) => {
        setActivePersonas((current) =>
            current.find((p) => p.id === persona.id)
                ? current.filter((p) => p.id !== persona.id)
                : [...current, persona]
        );
    };

    const handleGroupSelect = () => {
        setActivePersonas(personas);
    };

    const handleStartChat = async () => {
        if (activePersonas.length === 0) return;

        setIsSelectionView(false);
        setIsLoading(true);

        try {
            if (activePersonas.length === 1) {
                const response = await generateAIResponse(
                    "Say hello and introduce yourself briefly",
                    [activePersonas[0]],
                    temperature,
                    personalityTone
                );
                addMessage(response, activePersonas[0].id);
            } else {
                const responses = await generateAIResponse(
                    "Say hello and introduce yourself briefly",
                    activePersonas,
                    temperature,
                    personalityTone
                );

                const shuffledPersonaIds = Object.keys(responses).sort(
                    () => Math.random() - 0.5
                );

                const firstPersonaId = shuffledPersonaIds[0];
                addMessage(responses[firstPersonaId], firstPersonaId);

                for (let i = 1; i < shuffledPersonaIds.length; i++) {
                    const personaId = shuffledPersonaIds[i];
                    const randomDelay = 1000 + Math.random() * 2000;

                    setTimeout(() => {
                        addMessage(responses[personaId], personaId);
                    }, randomDelay);
                }
            }
        } catch (error) {
            console.error("Error getting welcome message:", error);
            addMessage(
                `Hello! How can I help you today?`,
                activePersonas[0]?.id || "system"
            );
        } finally {
            setIsLoading(false);
        }
    };

    const handleSendMessage = async () => {
        if (!inputMessage.trim() || isLoading) return;

        addMessage(inputMessage, "user");
        const sentMessage = inputMessage;
        setInputMessage("");
        setIsLoading(true);

        try {
            const response = await generateAIResponse(
                sentMessage,
                activePersonas,
                temperature,
                personalityTone
            );

            if (typeof response === "string") {
                addMessage(response, activePersonas[0].id);
            } else {
                const personaIds = Object.keys(response).sort(() => Math.random() - 0.5);

                const firstPersonaId = personaIds[0];
                addMessage(response[firstPersonaId], firstPersonaId);

                for (let i = 1; i < personaIds.length; i++) {
                    const personaId = personaIds[i];
                    const randomDelay = 1200 + Math.random() * 2200;

                    setTimeout(() => {
                        addMessage(response[personaId], personaId);
                    }, randomDelay);
                }
            }
        } catch (error) {
            console.error("Error generating response:", error);
            addMessage("Sorry, I couldn't process that message.", "system");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="flex flex-col min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 via-transparent to-purple-500/5 pointer-events-none" />
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

            {/* Minimal header for chat view only */}
            {!isSelectionView && (
                <header className="sticky top-0 z-50 backdrop-blur-lg bg-slate-900/80 border-b border-slate-700/50 shadow-lg">
                    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
                        <div className="flex items-center gap-4">
                            <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => {
                                    setIsSelectionView(true);
                                    setMessages([]);
                                    setActivePersonas([]);
                                }}
                                className="text-slate-400 hover:text-white hover:bg-slate-800/50 rounded-xl transition-all duration-200"
                            >
                                <ArrowLeft className="h-5 w-5" />
                            </Button>

                            <div className="flex items-center gap-3">
                                {activePersonas.length === 1 ? (
                                    <>
                                        <Avatar className="h-10 w-10 border-2 border-orange-500/50 ring-2 ring-orange-500/20">
                                            <img
                                                src={activePersonas[0].avatar}
                                                alt={activePersonas[0].name}
                                                className="object-cover"
                                            />
                                        </Avatar>
                                        <div className="flex flex-col">
                                            <span className="font-semibold text-white">{activePersonas[0].name}</span>
                                            <span className="text-sm text-slate-400">AI Assistant</span>
                                        </div>
                                    </>
                                ) : (
                                    <>
                                        <div className="flex -space-x-2">
                                            {activePersonas.map((persona) => (
                                                <Avatar
                                                    key={persona.id}
                                                    className="h-10 w-10 border-2 border-slate-800 ring-2 ring-orange-500/20"
                                                >
                                                    <img
                                                        src={persona.avatar}
                                                        alt={persona.name}
                                                        className="object-cover"
                                                    />
                                                </Avatar>
                                            ))}
                                        </div>
                                        <div className="flex flex-col">
                                            <span className="font-semibold text-white">Group Chat</span>
                                            <span className="text-sm text-slate-400">
                                                {activePersonas.length} AI Assistants
                                            </span>
                                        </div>
                                    </>
                                )}
                            </div>
                        </div>
                    </div>
                </header>
            )}

            <main className="flex-1 relative z-10">
                {isSelectionView ? (
                    <div className="px-4 py-8 sm:px-6 lg:px-8 min-h-screen flex items-center">
                        <div className="max-w-5xl mx-auto w-full">
                            {/* Hero section */}
                            <div className="text-center mb-12 lg:mb-16">

                                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
                                    <span className="inline">☕ Chai With </span>
                                    <span className="bg-gradient-to-r from-orange-400 via-orange-500 to-yellow-500 bg-clip-text text-transparent">
                                        AI Buddies
                                    </span>
                                </h1>
                                <p className="text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
                                    Engage in meaningful conversations with AI personalities.
                                    Choose your companions and start an intelligent dialogue.
                                </p>
                            </div>

                            {/* Persona cards grid - optimized for 2 cards */}
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 mb-12 max-w-4xl mx-auto">
                                {personas.map((persona) => (
                                    <PersonaCard
                                        key={persona.id}
                                        persona={persona}
                                        isSelected={activePersonas.some((p) => p.id === persona.id)}
                                        onClick={() => handlePersonaSelect(persona)}
                                    />
                                ))}
                            </div>

                            {/* Action section */}
                            <div className="text-center space-y-6">
                                <div className="flex flex-wrap items-center justify-center gap-4">
                                    <p className="text-slate-400">
                                        Chat with both AI personalities together
                                    </p>
                                    <button
                                        onClick={handleGroupSelect}
                                        className="inline-flex items-center gap-2 text-orange-400 hover:text-orange-300 transition-colors duration-200 font-medium"
                                    >
                                        Select Both
                                        <span className="w-1 h-1 bg-orange-400 rounded-full"></span>
                                    </button>
                                </div>

                                <Button
                                    size="lg"
                                    className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-semibold px-8 py-4 rounded-xl shadow-lg hover:shadow-orange-500/25 transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                                    disabled={activePersonas.length === 0}
                                    onClick={handleStartChat}
                                >
                                    {activePersonas.length === 2
                                        ? "Start Group Chat with Both"
                                        : activePersonas.length === 1
                                            ? `Start Chat with ${activePersonas[0]?.name}`
                                            : "Select a Persona to Start"}
                                </Button>
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className="flex flex-col h-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
                        {/* Chat area */}
                        <div className="flex-1 flex flex-col min-h-0">
                            <ScrollArea className="flex-1 rounded-2xl bg-slate-900/50 backdrop-blur-lg border border-slate-700/50 shadow-2xl p-4 lg:p-6 mb-4">
                                <div className="space-y-4 lg:space-y-6">
                                    {messages.map((message) => (
                                        <MessageBubble
                                            key={message.id}
                                            message={message}
                                            personas={personas}
                                        />
                                    ))}
                                    {isLoading && (
                                        <div className="flex items-center space-x-2 text-orange-400">
                                            <div className="flex space-x-1">
                                                <div className="w-2 h-2 bg-orange-500 rounded-full animate-bounce"></div>
                                                <div className="w-2 h-2 bg-orange-500 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                                                <div className="w-2 h-2 bg-orange-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                                            </div>
                                            <span className="text-sm text-slate-400">AI is thinking...</span>
                                        </div>
                                    )}
                                    <div ref={messagesEndRef} />
                                </div>
                            </ScrollArea>

                            {/* Input area */}
                            <div className="bg-slate-900/70 backdrop-blur-lg rounded-2xl border border-slate-700/50 p-4 shadow-xl">
                                <div className="flex gap-3">
                                    <div className="flex-1">
                                        <Input
                                            placeholder="Share your thoughts..."
                                            value={inputMessage}
                                            onChange={(e) => setInputMessage(e.target.value)}
                                            onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && handleSendMessage()}
                                            className="bg-slate-800/50 border-slate-600/50 text-white placeholder:text-slate-400 rounded-xl px-4 py-3 text-lg focus:ring-2 focus:ring-orange-500/50 focus:border-orange-500/50 transition-all duration-200"
                                        />
                                    </div>

                                    <Popover>
                                        <PopoverTrigger asChild>
                                            <Button
                                                variant="outline"
                                                size="icon"
                                                className="bg-slate-800/50 border-slate-600/50 hover:bg-orange-500/20 hover:border-orange-500/50 text-slate-300 hover:text-orange-400 rounded-xl w-12 h-12 transition-all duration-200"
                                            >
                                                <Settings className="h-5 w-5" />
                                            </Button>
                                        </PopoverTrigger>
                                        <PopoverContent className="w-80 bg-slate-900/95 backdrop-blur-lg border-slate-700/50 rounded-xl shadow-2xl">
                                            <div className="space-y-6">
                                                <h3 className="font-semibold text-orange-400 text-lg">AI Settings</h3>

                                                <div className="space-y-4">
                                                    <div className="space-y-2">
                                                        <div className="flex justify-between items-center">
                                                            <span className="text-sm font-medium text-slate-300">Temperature</span>
                                                            <span className="text-sm font-mono bg-slate-800 px-2 py-1 rounded text-orange-400">
                                                                {temperature.toFixed(1)}
                                                            </span>
                                                        </div>
                                                        <Slider
                                                            value={[temperature]}
                                                            max={1}
                                                            min={0}
                                                            step={0.1}
                                                            onValueChange={(value) => setTemperature(value[0])}
                                                            className="cursor-pointer"
                                                        />
                                                        <p className="text-xs text-slate-400">
                                                            Lower for consistent, higher for creative responses
                                                        </p>
                                                    </div>

                                                    <div className="space-y-3">
                                                        <span className="text-sm font-medium text-slate-300">Personality Tone</span>
                                                        <div className="grid grid-cols-2 gap-2">
                                                            {["default", "funny", "advice", "educational"].map((tone) => (
                                                                <Button
                                                                    key={tone}
                                                                    variant={personalityTone === tone ? "default" : "outline"}
                                                                    size="sm"
                                                                    className={personalityTone === tone
                                                                        ? "bg-orange-500 hover:bg-orange-600 text-white border-orange-500"
                                                                        : "bg-slate-800/50 hover:bg-orange-500/20 border-slate-600/50 hover:border-orange-500/50 text-slate-300 hover:text-orange-400"
                                                                    }
                                                                    onClick={() => setPersonalityTone(tone)}
                                                                >
                                                                    {tone.charAt(0).toUpperCase() + tone.slice(1)}
                                                                </Button>
                                                            ))}
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </PopoverContent>
                                    </Popover>

                                    <Button
                                        className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white rounded-xl w-12 h-12 shadow-lg hover:shadow-orange-500/25 transition-all duration-200 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                                        onClick={handleSendMessage}
                                        disabled={isLoading || !inputMessage.trim()}
                                    >
                                        <Send className="h-5 w-5" />
                                    </Button>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
};

export default Index;
