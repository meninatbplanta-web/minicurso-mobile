import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Lesson } from "@/lib/lessons";
import { cn } from "@/lib/utils";
import { ArrowLeft, CheckCircle, FileText, Play, Quote } from "lucide-react";

interface LessonViewProps {
  lesson: Lesson;
  onBack: () => void;
  onComplete: (lessonId: number) => void;
  isCompleted: boolean;
}

export function LessonView({ lesson, onBack, onComplete, isCompleted }: LessonViewProps) {
  return (
    <div className="animate-in slide-in-from-bottom-10 fade-in duration-500 pb-20">
      {/* Sticky Header */}
      <div className="sticky top-0 z-50 bg-white/90 dark:bg-gray-900/90 backdrop-blur-md border-b border-gray-200 dark:border-gray-800 px-4 py-3 flex items-center gap-3 shadow-sm">
        <Button variant="ghost" size="icon" onClick={onBack} className="rounded-full hover:bg-gray-100">
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div className="flex-1 min-w-0">
          <p className="text-xs font-bold text-primary uppercase tracking-wider">Aula 0{lesson.id}</p>
          <h2 className="text-sm font-bold truncate">{lesson.title}</h2>
        </div>
        {isCompleted && <Badge variant="secondary" className="bg-green-100 text-green-800"><CheckCircle className="w-3 h-3 mr-1" /> Concluída</Badge>}
      </div>

      {/* Video Section */}
      <div className="w-full aspect-video bg-black sticky top-[60px] z-40 shadow-lg">
        <iframe 
          width="100%" 
          height="100%" 
          src={lesson.videoUrl} 
          title={lesson.title}
          frameBorder="0" 
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
          allowFullScreen
        ></iframe>
      </div>

      <div className="container max-w-3xl mx-auto px-4 py-6">
        {/* Header Info */}
        <div className="mb-8">
          <h1 className="text-2xl font-heading font-bold mb-2 text-gray-900 dark:text-white">{lesson.title}</h1>
          <p className="text-lg text-primary font-medium mb-4">{lesson.subtitle}</p>
          <p className="text-gray-600 dark:text-gray-300 leading-relaxed">{lesson.description}</p>
        </div>

        <Separator className="my-6" />

        {/* Content Blocks */}
        <div className="space-y-8">
          {lesson.content.map((block, index) => (
            <div key={index} className="animate-in fade-in slide-in-from-bottom-4 duration-700" style={{ animationDelay: `${index * 100}ms` }}>
              
              {block.type === 'text' && (
                <div>
                  {block.title && <h3 className="text-xl font-bold mb-3 flex items-center gap-2"><FileText className="w-5 h-5 text-primary" /> {block.title}</h3>}
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-lg">{block.text}</p>
                </div>
              )}

              {block.type === 'quote' && (
                <blockquote className="border-l-4 border-primary pl-6 py-2 bg-gray-50 dark:bg-gray-800/50 rounded-r-lg italic text-gray-700 dark:text-gray-300 text-lg relative">
                  <Quote className="absolute top-2 left-1 w-3 h-3 text-primary/40" />
                  "{block.text}"
                  {block.author && <footer className="text-sm font-bold text-primary mt-2 not-italic">— {block.author}</footer>}
                </blockquote>
              )}

              {block.type === 'highlight' && (
                <Card className="bg-primary/5 border-primary/20 shadow-none">
                  <div className="p-5">
                    <h4 className="font-bold text-primary text-lg mb-2">{block.title}</h4>
                    <p className="text-gray-800 dark:text-gray-200">{block.text}</p>
                  </div>
                </Card>
              )}

              {block.type === 'list' && (
                <div>
                  {block.title && <h3 className="text-xl font-bold mb-4">{block.title}</h3>}
                  <ul className="space-y-3">
                    {block.items?.map((item, i) => (
                      <li key={i} className="flex items-start gap-3 bg-white dark:bg-gray-800 p-3 rounded-lg shadow-sm border border-gray-100 dark:border-gray-700">
                        <div className="mt-1 min-w-[20px] h-5 rounded-full bg-primary/10 flex items-center justify-center text-primary text-xs font-bold">
                          {i + 1}
                        </div>
                        <span className="text-gray-700 dark:text-gray-300">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="h-12"></div>

        {/* Action Button */}
        <div className="fixed bottom-0 left-0 right-0 p-4 bg-white/80 dark:bg-gray-900/80 backdrop-blur-lg border-t border-gray-200 dark:border-gray-800 z-50 flex justify-center">
          <Button 
            size="lg" 
            className={cn(
              "w-full max-w-md font-bold text-lg h-14 shadow-lg transition-all",
              isCompleted ? "bg-green-600 hover:bg-green-700" : "bg-primary hover:bg-primary/90"
            )}
            onClick={() => onComplete(lesson.id)}
          >
            {isCompleted ? (
              <><CheckCircle className="mr-2" /> Aula Concluída</>
            ) : (
              <><Play className="mr-2 fill-current" /> Marcar como Concluída</>
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}
