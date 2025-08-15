// React import not required with the new JSX transform
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { CheckCircle } from "lucide-react";

const PersonaCard = ({ persona, isSelected, onClick }) => {
    return (
        <Card
            className={`group relative overflow-hidden cursor-pointer transition-all duration-300 transform hover:scale-[1.02] hover:-translate-y-1 ${isSelected
                    ? "border-2 border-orange-500 bg-gradient-to-br from-orange-500/10 via-slate-800/50 to-slate-900/80 shadow-lg shadow-orange-500/20"
                    : "border border-slate-700/50 bg-gradient-to-br from-slate-800/50 to-slate-900/80 hover:border-slate-600/50 hover:shadow-xl hover:shadow-slate-900/20"
                } backdrop-blur-sm`}
            onClick={onClick}
        >
            {/* Gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-white/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

            <CardHeader className="pb-3 relative">
                {isSelected && (
                    <div className="absolute -top-1 -right-1 z-10">
                        <div className="w-6 h-6 bg-gradient-to-br from-orange-500 to-orange-600 rounded-full flex items-center justify-center shadow-lg">
                            <CheckCircle className="h-4 w-4 text-white" />
                        </div>
                    </div>
                )}

                <CardTitle className="flex items-center gap-4">
                    <div className="relative">
                        <Avatar className="h-12 w-12 border-2 border-orange-500/30 ring-2 ring-orange-500/10 transition-all duration-300 group-hover:ring-orange-500/20">
                            <img
                                src={persona.avatar}
                                alt={persona.name}
                                className="object-cover transition-transform duration-300 group-hover:scale-110"
                            />
                        </Avatar>
                        <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-slate-800 rounded-full"></div>
                    </div>
                    <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-white text-lg leading-tight">{persona.name}</h3>
                        <p className="text-orange-400 text-sm font-medium">{persona.title}</p>
                    </div>
                </CardTitle>
            </CardHeader>

            <CardContent className="pb-4">
                <p className="text-slate-300 text-sm leading-relaxed line-clamp-3">{persona.bio}</p>
            </CardContent>

            <CardFooter className="pt-2 flex flex-wrap gap-2">
                {persona.specialties.slice(0, 3).map((specialty, index) => (
                    <Badge
                        key={index}
                        variant="outline"
                        className="bg-slate-800/50 border-orange-500/30 text-orange-300 text-xs px-2 py-1 hover:bg-orange-500/10 transition-colors duration-200"
                    >
                        {specialty}
                    </Badge>
                ))}
                {persona.specialties.length > 3 && (
                    <Badge
                        variant="outline"
                        className="bg-slate-700/50 border-slate-600/50 text-slate-400 text-xs px-2 py-1"
                    >
                        +{persona.specialties.length - 3}
                    </Badge>
                )}
            </CardFooter>

            {/* Selection indicator */}
            {isSelected && (
                <div className="absolute inset-0 border-2 border-orange-500 rounded-lg pointer-events-none">
                    <div className="absolute inset-0 bg-orange-500/5 rounded-lg"></div>
                </div>
            )}
        </Card>
    );
};

export default PersonaCard;
