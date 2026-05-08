import React, { useState, useEffect, useRef } from 'react';
import { Sidebar } from './components/layout/Sidebar';
import { Workspace } from './components/layout/Workspace';
import { Explorer } from './components/layout/Explorer';
import { lessons } from './data/lessons';
import { initializeDatabase, getDbSchema, gradeQuery } from './data/initDb';
import { CheckCircle2 } from 'lucide-react';

function App() {
  const [db, setDb] = useState(null);
  const [schema, setSchema] = useState([]);
  const [isDbReady, setIsDbReady] = useState(false);
  const [initError, setInitError] = useState(null);

  // Persistence (Phase 4)
  const savedCompleted = JSON.parse(localStorage.getItem('sqlqc_completed') || '[]');
  const savedQueries = JSON.parse(localStorage.getItem('sqlqc_queries') || '{}');
  const savedCurrent = localStorage.getItem('sqlqc_current') || lessons[0].id;

  const [currentLessonId, setCurrentLessonId] = useState(savedCurrent);
  const [completedLessons, setCompletedLessons] = useState(savedCompleted);
  
  const currentLesson = lessons.find(l => l.id === currentLessonId) || lessons[0];
  const initialQuery = savedQueries[currentLessonId] !== undefined ? savedQueries[currentLessonId] : currentLesson.defaultQuery;
  
  const [query, setQuery] = useState(initialQuery);
  const [results, setResults] = useState(null);
  const [error, setError] = useState(null);
  const [isSuccess, setIsSuccess] = useState(false);
  const [isExecuting, setIsExecuting] = useState(false);

  // Init DB
  useEffect(() => {
    async function init() {
      try {
        const database = await initializeDatabase();
        setDb(database);
        setSchema(getDbSchema(database));
        setIsDbReady(true);
      } catch (err) {
        console.error("Failed to init DB:", err);
        setInitError(err.message || "Failed to initialize SQL.js");
      }
    }
    init();
  }, []);

  // Auto-save progress
  useEffect(() => {
    localStorage.setItem('sqlqc_completed', JSON.stringify(completedLessons));
    localStorage.setItem('sqlqc_current', currentLessonId);
  }, [completedLessons, currentLessonId]);

  // Handle Query changes & Auto-save
  const handleQueryChange = (val) => {
    setQuery(val);
    const queries = JSON.parse(localStorage.getItem('sqlqc_queries') || '{}');
    queries[currentLessonId] = val;
    localStorage.setItem('sqlqc_queries', JSON.stringify(queries));
  };

  const handleSelectLesson = (id) => {
    setCurrentLessonId(id);
    const newLesson = lessons.find(l => l.id === id);
    const queries = JSON.parse(localStorage.getItem('sqlqc_queries') || '{}');
    setQuery(queries[id] !== undefined ? queries[id] : newLesson.defaultQuery);
    setResults(null);
    setError(null);
    setIsSuccess(false);
  };

  const handleRunQuery = () => {
    if (!isDbReady || !db) return;
    setIsExecuting(true);
    setError(null);
    setResults(null);
    setIsSuccess(false);

    try {
      // Execute the user's query
      const res = db.exec(query);
      setResults(res);

      // Grade the result against the dynamically generated expected JSON
      const expectedRes = db.exec(currentLesson.solutionQuery);
      const grade = gradeQuery(res, expectedRes);
      if (grade.pass) {
        setIsSuccess(true);
        if (!completedLessons.includes(currentLessonId)) {
          setCompletedLessons([...completedLessons, currentLessonId]);
        }
      } else {
        // Show hint/error if not correct
        setError(grade.message);
      }
    } catch (err) {
      // Catch SQL Syntax errors and display in console
      setError(err.message);
    } finally {
      setIsExecuting(false);
    }
  };

  if (initError) {
    return (
      <div className="h-screen w-full flex flex-col items-center justify-center bg-background text-foreground">
        <h1 className="text-2xl font-bold text-destructive mb-2">Database Initialization Error</h1>
        <p className="text-muted-foreground bg-destructive/10 p-4 rounded-md font-mono mt-4 max-w-[80%] break-words">
          {initError}
        </p>
      </div>
    );
  }

  if (!isDbReady) {
    return <div className="h-screen w-full flex items-center justify-center bg-background text-foreground">Loading Database Engine...</div>;
  }

  return (
    <div className="flex w-full h-screen overflow-hidden bg-background text-foreground font-sans">
      <div className="w-[20%] min-w-[200px] flex-shrink-0">
        <Sidebar 
          lessons={lessons} 
          currentLessonId={currentLessonId} 
          onSelectLesson={handleSelectLesson}
          completedLessons={completedLessons}
        />
      </div>
      <div className="flex-1 min-w-[400px] flex-shrink-0">
        <Workspace 
          lesson={currentLesson}
          query={query}
          setQuery={handleQueryChange}
          onRunQuery={handleRunQuery}
          isExecuting={isExecuting}
        />
      </div>
      <div className="w-[30%] min-w-[300px] flex-shrink-0 relative flex flex-col h-screen bg-card border-l">
        {/* Success Banner */}
        {isSuccess && (
          <div className="absolute top-4 left-1/2 -translate-x-1/2 z-50 bg-green-500 text-white px-4 py-2 rounded-lg shadow-lg flex items-center gap-2 animate-in fade-in slide-in-from-top-5">
            <CheckCircle2 className="w-5 h-5" />
            <span className="font-medium text-sm">Chúc mừng! Bạn đã hoàn thành bài tập này.</span>
          </div>
        )}
        <Explorer 
          schema={schema}
          results={results}
          error={error}
          isSuccess={isSuccess}
          executionFlow={currentLesson.executionFlow}
        />
      </div>
    </div>
  );
}

export default App;
