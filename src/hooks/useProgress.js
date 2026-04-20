import { useState, useEffect } from 'react';
import { modules } from '../constants/courseData';

export function useProgress() {
  const [completedModules, setCompletedModules] = useState(() => {
    const saved = localStorage.getItem('courseProgress');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('courseProgress', JSON.stringify(completedModules));
  }, [completedModules]);

  const markModuleCompleted = (moduleId) => {
    if (!completedModules.includes(moduleId)) {
      setCompletedModules([...completedModules, moduleId]);
    }
  };

  const isModuleUnlocked = (moduleId) => {
    if (moduleId === 1) return true;
    // Previous module must be completed
    return completedModules.includes(moduleId - 1);
  };

  const isModuleCompleted = (moduleId) => {
    return completedModules.includes(moduleId);
  };

  const totalCompleted = completedModules.length;
  const isCourseCompleted = totalCompleted === modules.length;

  return {
    completedModules,
    markModuleCompleted,
    isModuleUnlocked,
    isModuleCompleted,
    totalCompleted,
    isCourseCompleted,
    totalModules: modules.length
  };
}
