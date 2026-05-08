import React from 'react';
import ReactMarkdown from 'react-markdown';
import Editor from '@monaco-editor/react';
import { Button } from '../ui/button';
import { Play, GripHorizontal, Lightbulb } from 'lucide-react';
import { ScrollArea } from '../ui/scroll-area';
import { PanelGroup as ResizablePanelGroup, Panel as ResizablePanel, PanelResizeHandle as ResizableHandle } from "react-resizable-panels";

export function Workspace({ lesson, query, setQuery, onRunQuery, isExecuting }) {
  if (!lesson) {
    return <div className="w-full flex items-center justify-center text-muted-foreground">Select a lesson</div>;
  }

  return (
    <div className="w-full h-full border-r bg-background">
      <ResizablePanelGroup direction="vertical">
        {/* Theory Area */}
        <ResizablePanel defaultSize={40} minSize={20}>
          <div className="h-full flex flex-col bg-background">
            <div className="p-4 border-b bg-muted/30">
              <h2 className="font-bold text-lg">{lesson.title}</h2>
            </div>
            <ScrollArea className="flex-1 p-6 prose prose-sm dark:prose-invert max-w-none">
              <ReactMarkdown>{lesson.description}</ReactMarkdown>
            </ScrollArea>
          </div>
        </ResizablePanel>

        {/* Resizer Handle */}
        <ResizableHandle className="h-2 w-full bg-border/50 flex items-center justify-center cursor-row-resize hover:bg-primary/20 transition-colors group relative z-50">
          <div className="absolute w-8 h-4 rounded-full bg-border flex items-center justify-center group-hover:bg-primary/30 transition-colors">
            <GripHorizontal className="w-3 h-3 text-muted-foreground group-hover:text-primary" />
          </div>
        </ResizableHandle>

        {/* Editor Area */}
        <ResizablePanel defaultSize={60} minSize={15} maxSize={80}>
          <div className="h-full flex flex-col relative bg-background">
            <div className="flex-1 pt-4">
              <Editor
                height="100%"
                defaultLanguage="sql"
                theme="vs-dark"
                value={query}
                onChange={(value) => setQuery(value)}
                options={{
                  minimap: { enabled: false },
                  fontSize: 14,
                  wordWrap: 'on',
                  lineNumbers: 'on',
                  padding: { top: 16 },
                  automaticLayout: true // Đảm bảo Monaco Editor tự động đổi size theo container
                }}
              />
            </div>
            
            {/* Actions */}
            <div className="absolute bottom-6 right-6 z-10 flex gap-2">
              <Button 
                variant="secondary"
                onClick={() => setQuery(lesson.hintQuery || "-- Gợi ý: Hãy đọc kỹ yêu cầu bài toán.")}
                className="shadow-lg"
              >
                <Lightbulb className="w-4 h-4 mr-2" />
                Gợi ý
              </Button>
              <Button 
                onClick={onRunQuery} 
                disabled={isExecuting}
                className="shadow-lg shadow-primary/20"
              >
                <Play className="w-4 h-4 mr-2" />
                Run Query
              </Button>
            </div>
          </div>
        </ResizablePanel>
      </ResizablePanelGroup>
    </div>
  );
}
