import { LessonCard } from "@/components/LessonCard";
import { LessonView } from "@/components/LessonView";
import { Progress } from "@/components/ui/progress";
import { Lesson, lessons } from "@/lib/lessons";
import { cn } from "@/lib/utils";
import { Award, BookOpen, ChevronRight } from "lucide-react";
import { useState } from "react";

export default function Home() {
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);
  const [completedLessons, setCompletedLessons] = useState<number[]>([]);

  const progress = Math.round((completedLessons.length / lessons.length) * 100);

  const handleLessonSelect = (lesson: Lesson) => {
    setSelectedLesson(lesson);
    window.scrollTo(0, 0);
  };

  const handleLessonComplete = (lessonId: number) => {
    if (!completedLessons.includes(lessonId)) {
      setCompletedLessons([...completedLessons, lessonId]);
    }
    // Optional: Auto close or show success message
  };

  if (selectedLesson) {
    return (
      <LessonView 
        lesson={selectedLesson} 
        onBack={() => setSelectedLesson(null)}
        onComplete={handleLessonComplete}
        isCompleted={completedLessons.includes(selectedLesson.id)}
      />
    );
  }

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Hero Header */}
      <div className="relative h-[300px] w-full overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 to-background z-10"></div>
        <img 
          src="/images/hero-banner.jpg" 
          alt="Minicurso Análise Corporal" 
          className="w-full h-full object-cover"
        />
        <div className="absolute bottom-0 left-0 w-full p-6 z-20">
          <div className="container mx-auto">
            <span className="inline-block px-3 py-1 bg-primary/90 text-white text-xs font-bold rounded-full mb-3 uppercase tracking-wider shadow-lg backdrop-blur-sm">
              Minicurso Gratuito
            </span>
            <h1 className="text-3xl md:text-4xl font-heading font-bold text-white mb-2 drop-shadow-md">
              Introdução à <br/>Análise Corporal
            </h1>
            <p className="text-gray-200 text-sm md:text-base max-w-md drop-shadow-sm">
              Descubra como o formato do corpo revela a mente e transforme sua percepção sobre pessoas.
            </p>
          </div>
        </div>
      </div>

      {/* Progress Section */}
      <div className="container mx-auto px-4 -mt-6 relative z-30 mb-8">
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-soft p-5 border border-gray-100 dark:border-gray-700">
          <div className="flex justify-between items-end mb-2">
            <div>
              <p className="text-xs font-bold text-gray-500 uppercase tracking-wider">Seu Progresso</p>
              <p className="text-2xl font-bold text-primary">{progress}%</p>
            </div>
            <div className="text-right">
              <p className="text-xs text-gray-500">{completedLessons.length} de {lessons.length} aulas</p>
            </div>
          </div>
          <Progress value={progress} className="h-2 bg-gray-100 dark:bg-gray-700" />
          
          {progress === 100 && (
            <div className="mt-4 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg flex items-center gap-3 border border-green-100 dark:border-green-800 animate-in fade-in zoom-in duration-500">
              <div className="bg-green-100 p-2 rounded-full text-green-600">
                <Award className="w-5 h-5" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-bold text-green-800 dark:text-green-300">Parabéns! Curso Concluído</p>
                <p className="text-xs text-green-600 dark:text-green-400">Seu certificado já está disponível.</p>
              </div>
              <ChevronRight className="w-4 h-4 text-green-600" />
            </div>
          )}
        </div>
      </div>

      {/* Timeline Section */}
      <div className="container mx-auto px-4">
        <div className="flex items-center gap-2 mb-6">
          <BookOpen className="w-5 h-5 text-primary" />
          <h2 className="text-xl font-heading font-bold text-gray-900 dark:text-white">Cronograma de Aulas</h2>
        </div>

        <div className="relative pl-4 border-l-2 border-gray-200 dark:border-gray-800 space-y-8 ml-2">
          {lessons.map((lesson, index) => (
            <div key={lesson.id} className="relative">
              {/* Timeline Dot */}
              <div className={cn(
                "absolute -left-[25px] top-6 w-4 h-4 rounded-full border-2 transition-colors duration-300 z-10",
                completedLessons.includes(lesson.id) 
                  ? "bg-green-500 border-green-500" 
                  : (index === 0 || completedLessons.includes(lessons[index-1]?.id) ? "bg-primary border-primary" : "bg-white border-gray-300")
              )}></div>
              
              <LessonCard 
                lesson={lesson} 
                onSelect={handleLessonSelect}
                isCompleted={completedLessons.includes(lesson.id)}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-12 py-8 bg-white dark:bg-gray-900 border-t border-gray-100 dark:border-gray-800 text-center">
        <div className="container mx-auto px-4">
          <p className="text-sm text-gray-500">
            © 2026 Minicurso de Análise Corporal. <br/>Todos os direitos reservados.
          </p>
        </div>
      </footer>
    </div>
  );
}
