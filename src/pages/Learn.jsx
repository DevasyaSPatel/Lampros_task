import React, { useState } from 'react';
import { modules } from '../constants/courseData';
import { useProgress } from '../hooks/useProgress';
import ModuleCard from '../components/ModuleCard';
import QuizModal from '../components/QuizModal';

export default function Learn() {
  const { isModuleUnlocked, isModuleCompleted, markModuleCompleted } = useProgress();
  const [activeModule, setActiveModule] = useState(null);
  const [showQuiz, setShowQuiz] = useState(false);

  const handleModuleClick = (module) => {
    setActiveModule(module);
    setShowQuiz(false);
  };

  const handleQuizSuccess = (moduleId) => {
    markModuleCompleted(moduleId);
    setShowQuiz(false);
    setActiveModule(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-extrabold text-white mb-8">Course Modules</h1>
      
      {!activeModule ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {modules.map(module => (
            <ModuleCard 
              key={module.id}
              module={module}
              isUnlocked={isModuleUnlocked(module.id)}
              isCompleted={isModuleCompleted(module.id)}
              onClick={handleModuleClick}
            />
          ))}
        </div>
      ) : (
        <div className="bg-gray-800 rounded-2xl p-8 border border-gray-700">
          <button 
            onClick={() => setActiveModule(null)}
            className="text-gray-400 hover:text-white mb-6 flex items-center font-semibold"
          >
            ← Back to Modules
          </button>
          
          <span className="text-blue-400 font-bold tracking-wider uppercase text-sm mb-2 block">
            Module {activeModule.id}
          </span>
          <h2 className="text-3xl font-bold text-white mb-6">{activeModule.title}</h2>
          
          <div className="prose prose-invert max-w-none mb-10 text-gray-300 text-lg leading-relaxed">
            <p>{activeModule.content}</p>
          </div>
          
          {!isModuleCompleted(activeModule.id) ? (
            <button 
              onClick={() => setShowQuiz(true)}
              className="bg-blue-600 hover:bg-blue-500 text-white px-8 py-4 rounded-xl font-bold text-lg transition-transform hover:scale-105 active:scale-95 shadow-lg shadow-blue-500/30"
            >
              Take Quiz
            </button>
          ) : (
            <div className="bg-green-900/40 text-green-400 border border-green-800 p-4 rounded-xl font-bold flex items-center">
               ✅ You have already completed this module!
            </div>
          )}
        </div>
      )}

      {showQuiz && activeModule && (
        <QuizModal 
          module={activeModule}
          onClose={() => setShowQuiz(false)}
          onSuccess={handleQuizSuccess}
        />
      )}
    </div>
  );
}
