# ☕ Chai With AI Buddies

An interactive React-based chat application that lets you have conversations with AI personas of popular tech educators **Hitesh Choudhary** and **Piyush Garg**. Experience their unique teaching styles, humor, and expertise through AI-powered conversations.

## Screenshots

Below are a few screenshots showing the application:

### Homepage

![Homepage](src/assets/homepage.png)

### Chat with Hitesh Choudhary Sir

![Chat with Hitesh](src/assets/chatWithHiteshSir.png)

### Chat with Piyush Garg Sir

![Chat with Piyush](src/assets/chatWithPiyushSir.png)

## 🌟 Features

### 🎯 AI Personas

- **Hitesh Choudhary** - Tech Educator & Entrepreneur

  - Specialties: JavaScript, Python, Web Development, DSA, AI
  - Style: Hindi-English mix with humor, chai references, and relatable tech content
  - Famous for: "Hanji! Chai aur code, bs isi mein zindagi set hai ☕💻"

- **Piyush Garg** - Educator & Content Creator
  - Specialties: Docker, React, Node.js, Gen AI, Career Advice
  - Style: Straightforward desi swag with funny emojis and practical advice
  - Famous for: "Dekho bhai! System design ka dar khatam, coding se pyaar badhao 🧠❤️"

### 💬 Chat Modes

- **Individual Chat**: Talk one-on-one with either persona
- **Group Chat**: Engage both personas in a dynamic group conversation
- **Real-time Responses**: AI-powered responses using Google's Gemini API

### ⚙️ Customization Options

- **Temperature Control**: Adjust AI creativity (0.0 - 1.0)
- **Personality Tones**:
  - Default: Natural conversation style
  - Funny: Extra humor and playful responses
  - Advice: Mentorship-focused guidance
  - Educational: Detailed explanations and teaching

### 🎨 Modern UI/UX

- **Dark Theme**: Sleek dark interface with orange accent colors
- **Responsive Design**: Works seamlessly on desktop and mobile
- **Smooth Animations**: Polished interactions with hover effects
- **Real-time Typing Indicators**: Visual feedback during AI response generation

## 🛠️ Tech Stack

### Frontend

- **React** - Component-based UI framework
- **Vite** - Fast build tool and development server
- **React Router DOM** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **shadcn/ui** - Beautiful and accessible component library

### AI Integration

- **Google Generative AI (Gemini)** - Advanced AI language model
- **@google/generative-ai** - Official Google AI SDK

### UI Components & Libraries

- **Radix UI** - Headless, accessible component primitives
- **Lucide React** - Beautiful icons
- **React Hook Form** - Form state management
- **TanStack Query** - Server state management
- **Sonner** - Toast notifications

### Development Tools

- **ESLint** - Code linting and quality
- **PostCSS** - CSS processing
- **Autoprefixer** - CSS vendor prefixing

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn package manager
- Google Gemini API key

### Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd Persona-ai-main
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Environment Setup**
   Create a `.env` file in the root directory:

   ```env
   VITE_GEMINI_API=your_google_gemini_api_key_here
   ```

4. **Start development server**

   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
npm run preview
```

## 📱 How to Use

1. **Select Personas**: Choose to chat with Hitesh, Piyush, or both
2. **Start Conversation**: Click "Start Chat" to begin
3. **Customize Experience**: Use the settings panel to adjust AI behavior
4. **Enjoy the Chat**: Ask questions, seek advice, or just have fun conversations!

## 🎨 Design Philosophy

### Visual Design

- **Dark Theme**: Easy on the eyes for long coding sessions
- **Orange Accent**: Represents warmth and energy (like chai!)
- **Gradient Effects**: Modern, polished appearance
- **Responsive Layout**: Adapts to all screen sizes

### User Experience

- **Intuitive Navigation**: Clear paths between selection and chat views
- **Immediate Feedback**: Loading states and animations
- **Accessibility**: Built with screen readers and keyboard navigation in mind

## 🧩 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── ui/             # shadcn/ui components
│   ├── MessageBubble.jsx
│   └── PersonaCard.jsx
├── data/               # Static data and configurations
│   └── personas.js     # Persona definitions and characteristics
├── hooks/              # Custom React hooks
├── lib/                # Utility libraries
├── pages/              # Main application pages
│   ├── Index.jsx       # Main chat interface
│   └── NotFound.jsx    # 404 page
└── utils/              # Helper functions
    └── aiResponse.js   # AI integration logic
```

## 🔧 Configuration

### Persona Customization

Personas are defined in `src/data/personas.js` with:

- Personal information and avatars
- Specialties and expertise areas
- Communication style and voice patterns
- Signature phrases and examples
- Course promotion content

### AI Settings

- **Temperature**: Controls randomness (0 = deterministic, 1 = creative)
- **Personality Tones**: Modifies response style and approach
- **Context Management**: Maintains conversation continuity

## Acknowledgments

- **Hitesh Choudhary** - For inspiring countless developers and making coding accessible
- **Piyush Garg** - For practical tech education and career guidance

---

**Made with ☕ and 💻 for the developer community**

_Experience the wisdom and humor of your favorite tech educators through AI-powered conversations!_
