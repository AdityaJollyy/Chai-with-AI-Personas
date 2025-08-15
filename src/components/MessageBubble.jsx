// React import not required with the new JSX transform
import { Avatar } from "@/components/ui/avatar";
import { format } from "date-fns";

const MessageBubble = ({ message, personas }) => {
    const isUserMessage = message.sender === "user";
    const isSystemMessage = message.sender === "system";
    const isGroupMessage = message.sender === "group";

    const persona =
        isUserMessage || isSystemMessage || isGroupMessage
            ? null
            : personas.find((p) => p.id === message.sender);

    if (isSystemMessage) {
        return (
            <div className="flex justify-center my-6 animate-fade-in">
                <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 text-slate-300 text-sm px-4 py-2 rounded-full shadow-lg">
                    {message.content}
                </div>
            </div>
        );
    }

    if (isUserMessage) {
        return (
            <div className="flex flex-col items-end mb-6 animate-fade-in">
                <div className="max-w-[80%] lg:max-w-[70%]">
                    <div className="bg-gradient-to-br from-orange-500 to-orange-600 text-white px-4 py-3 rounded-2xl rounded-br-md shadow-lg">
                        <p className="text-white leading-relaxed">{message.content}</p>
                    </div>
                    <div className="flex items-center justify-end gap-2 mt-2 mr-2">
                        <span className="text-xs text-slate-400">
                            {format(new Date(message.timestamp), "h:mm a")}
                        </span>
                        <div className="w-1 h-1 bg-slate-500 rounded-full"></div>
                        <span className="text-xs text-slate-400">You</span>
                    </div>
                </div>
            </div>
        );
    }

    if (isGroupMessage) {
        return (
            <div className="flex gap-3 mb-6 animate-fade-in">
                <div className="relative">
                    <Avatar className="h-10 w-10 mt-1 border-2 border-orange-500/30 ring-2 ring-orange-500/10">
                        <div className="flex items-center justify-center h-full w-full bg-gradient-to-br from-orange-500 to-orange-600 text-white text-sm font-bold">
                            G
                        </div>
                    </Avatar>
                    <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 border-2 border-slate-900 rounded-full"></div>
                </div>
                <div className="flex flex-col flex-1 max-w-[80%] lg:max-w-[70%]">
                    <div className="bg-slate-800/70 backdrop-blur-sm border border-slate-700/50 text-white px-4 py-3 rounded-2xl rounded-tl-md shadow-lg">
                        <p className="text-slate-100 leading-relaxed">{message.content}</p>
                    </div>
                    <div className="flex items-center gap-2 mt-2 ml-2">
                        <span className="text-xs font-medium text-orange-400">Group Chat</span>
                        <div className="w-1 h-1 bg-slate-500 rounded-full"></div>
                        <span className="text-xs text-slate-400">
                            {format(new Date(message.timestamp), "h:mm a")}
                        </span>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="flex gap-3 mb-6 animate-fade-in">
            <div className="relative">
                <Avatar className="h-10 w-10 mt-1 border-2 border-orange-500/30 ring-2 ring-orange-500/10">
                    <img
                        src={persona?.avatar}
                        alt={persona?.name}
                        className="object-cover"
                    />
                </Avatar>
                <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 border-2 border-slate-900 rounded-full"></div>
            </div>
            <div className="flex flex-col flex-1 max-w-[80%] lg:max-w-[70%]">
                <div className="bg-slate-800/70 backdrop-blur-sm border border-slate-700/50 text-white px-4 py-3 rounded-2xl rounded-tl-md shadow-lg">
                    <p className="text-slate-100 leading-relaxed">{message.content}</p>
                </div>
                <div className="flex items-center gap-2 mt-2 ml-2">
                    <span className="text-xs font-medium text-orange-400">{persona?.name}</span>
                    <div className="w-1 h-1 bg-slate-500 rounded-full"></div>
                    <span className="text-xs text-slate-400">
                        {format(new Date(message.timestamp), "h:mm a")}
                    </span>
                </div>
            </div>
        </div>
    );
};

export default MessageBubble;
