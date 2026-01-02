import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { getDaysUntilRelease, isLessonUnlocked, Lesson } from "@/lib/lessons";
import { cn } from "@/lib/utils";
import { CheckCircle2, Lock, PlayCircle } from "lucide-react";
import { useState } from "react";

interface LessonCardProps {
  lesson: Lesson;
  onSelect: (lesson: Lesson) => void;
  isCompleted?: boolean;
}

export function LessonCard({ lesson, onSelect, isCompleted = false }: LessonCardProps) {
  const unlocked = isLessonUnlocked(lesson.releaseDate);
  const daysLeft = getDaysUntilRelease(lesson.releaseDate);
  const releaseDateObj = new Date(lesson.releaseDate);
  const formattedDate = releaseDateObj.toLocaleDateString('pt-BR', { day: 'numeric', month: 'short' });

  return (
    <Card 
      className={cn(
        "overflow-hidden transition-all duration-300 mb-6 border-0 shadow-soft",
        unlocked 
          ? "bg-white dark:bg-gray-800 hover:translate-y-[-4px]" 
          : "bg-gray-100 dark:bg-gray-900 opacity-80"
      )}
    >
      <div className="relative h-48 w-full overflow-hidden">
        <img 
          src={lesson.thumbnail} 
          alt={lesson.title}
          className={cn(
            "w-full h-full object-cover transition-transform duration-500",
            unlocked ? "hover:scale-105" : "grayscale filter blur-[2px]"
          )}
        />
        
        <div className="absolute top-4 left-4">
          <Badge 
            variant={unlocked ? "default" : "secondary"}
            className={cn(
              "font-bold shadow-sm",
              unlocked ? "bg-primary text-white" : "bg-gray-200 text-gray-600"
            )}
          >
            AULA 0{lesson.id}
          </Badge>
        </div>

        {isCompleted && (
          <div className="absolute top-4 right-4 bg-green-500 text-white p-1 rounded-full shadow-md">
            <CheckCircle2 size={20} />
          </div>
        )}

        {!unlocked && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/40 backdrop-blur-[2px] text-white p-4 text-center">
            <Lock className="w-10 h-10 mb-2 opacity-80" />
            <p className="font-bold text-lg">Disponível em {formattedDate}</p>
            <p className="text-sm opacity-90">Faltam {daysLeft} dias</p>
          </div>
        )}
        
        {unlocked && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 hover:opacity-100 transition-opacity duration-300 cursor-pointer" onClick={() => onSelect(lesson)}>
            <PlayCircle className="w-16 h-16 text-white drop-shadow-lg" />
          </div>
        )}
      </div>

      <CardHeader className="pb-2 pt-4">
        <h3 className={cn("text-xl font-heading font-bold leading-tight", !unlocked && "text-gray-500")}>
          {lesson.title}
        </h3>
        <p className="text-sm text-muted-foreground font-medium">{lesson.subtitle}</p>
      </CardHeader>

      <CardContent className="pb-4">
        <p className="text-sm text-gray-600 dark:text-gray-300 line-clamp-2">
          {lesson.description}
        </p>
      </CardContent>

      <CardFooter className="pt-0">
        <Button 
          className={cn("w-full font-bold", unlocked ? "shadow-md" : "")} 
          variant={unlocked ? "default" : "outline"}
          disabled={!unlocked}
          onClick={() => onSelect(lesson)}
        >
          {unlocked ? (isCompleted ? "Reassistir Aula" : "Assistir Agora") : "Aguarde a Liberação"}
        </Button>
      </CardFooter>
    </Card>
  );
}
