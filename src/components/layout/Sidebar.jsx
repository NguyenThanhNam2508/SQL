import React from 'react';
import { Progress } from '../ui/progress';
import { ScrollArea } from '../ui/scroll-area';
import { cn } from '../../lib/utils';
import { CheckCircle2, Circle } from 'lucide-react';

export function Sidebar({ lessons, currentLessonId, onSelectLesson, completedLessons }) {
  const categories = [
    { name: "Cơ bản", id: "Cơ bản" },
    { name: "Trung cấp (Trọng tâm QC)", id: "Trung cấp (Trọng tâm QC)" },
    { name: "Nâng cao", id: "Nâng cao" },
    { name: "Luyện tập 1 (Săn Bug Thực Chiến)", id: "Luyện tập 1" }
  ];

  const totalLessons = lessons.length;
  const completedCount = completedLessons.length;
  const progressPercent = totalLessons === 0 ? 0 : Math.round((completedCount / totalLessons) * 100);

  return (
    <div className="w-full h-full border-r bg-card flex flex-col">
      <div className="p-4 border-b">
        <h2 className="font-bold text-lg mb-2">Lộ trình học SQL</h2>
        <div className="space-y-1">
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>Tiến độ</span>
            <span>{progressPercent}%</span>
          </div>
          <Progress value={progressPercent} className="h-2" />
        </div>
      </div>
      
      <ScrollArea className="flex-1 p-4">
        <div className="space-y-6">
          {categories.map(category => (
            <div key={category.id}>
              <h3 className="font-semibold text-sm text-muted-foreground mb-2 uppercase tracking-wider">
                {category.name}
              </h3>
              <div className="space-y-1">
                {lessons.filter(l => l.level === category.id).map(lesson => {
                  const isCompleted = completedLessons.includes(lesson.id);
                  const isSelected = currentLessonId === lesson.id;
                  
                  return (
                    <button
                      key={lesson.id}
                      onClick={() => onSelectLesson(lesson.id)}
                      className={cn(
                        "w-full flex items-center gap-2 px-3 py-2 text-sm rounded-md transition-colors text-left",
                        isSelected ? "bg-primary/10 text-primary font-medium" : "hover:bg-muted"
                      )}
                    >
                      {isCompleted ? (
                        <CheckCircle2 className="w-4 h-4 text-green-500 shrink-0" />
                      ) : (
                        <Circle className="w-4 h-4 text-muted-foreground shrink-0" />
                      )}
                      <span className="truncate">{lesson.title}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </ScrollArea>
    </div>
  );
}
