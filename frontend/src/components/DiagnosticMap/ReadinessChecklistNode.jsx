import React, { useState, useEffect } from 'react';
import { CheckSquare, Square } from 'lucide-react';

export const ReadinessChecklistNode = ({ checklist = [] }) => {
  const [items, setItems] = useState(checklist);

  useEffect(() => {
    setItems(checklist);
  }, [checklist]);

  const toggleItem = (id) => {
    setItems(prev => prev.map(item => {
      if (item.id === id) {
        return { ...item, completed: !item.completed };
      }
      return item;
    }));
  };

  const totalPoints = items.reduce((acc, curr) => acc + curr.impact_score, 0);
  const earnedPoints = items.filter(i => i.completed).reduce((acc, curr) => acc + curr.impact_score, 0);
  const readinessPct = totalPoints > 0 ? Math.round((earnedPoints / totalPoints) * 100) : 75;

  return (
    <div className="glass-card rounded-3xl p-6 sm:p-8 font-sans space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-zinc-200 dark:border-zinc-800/80 pb-4">
        <div className="flex items-center gap-2.5">
          <CheckSquare className="w-5 h-5 text-zinc-900 dark:text-zinc-100" />
          <h3 className="text-base font-bold text-zinc-900 dark:text-zinc-100 uppercase tracking-wide">
            Interactive Resume Change Checklist
          </h3>
        </div>
        
        <div className="flex items-center gap-2.5">
          <span className="text-xs text-zinc-500 font-medium">Readiness Score:</span>
          <span className="text-sm font-extrabold px-3.5 py-1 rounded-full bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900">
            {readinessPct}%
          </span>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full h-2.5 bg-zinc-200 dark:bg-zinc-800 rounded-full overflow-hidden">
        <div
          className="h-full bg-zinc-900 dark:bg-zinc-100 transition-all duration-500"
          style={{ width: `${readinessPct}%` }}
        />
      </div>

      {/* Checklist Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs pt-2">
        {items.map((item) => (
          <div
            key={item.id}
            onClick={() => toggleItem(item.id)}
            className={`p-3.5 rounded-2xl border flex items-center justify-between cursor-pointer transition-all ${
              item.completed
                ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 border-zinc-900 dark:border-zinc-100'
                : 'bg-zinc-100/50 dark:bg-zinc-900/50 border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:border-zinc-400'
            }`}
          >
            <div className="flex items-center gap-3">
              {item.completed ? (
                <CheckSquare className="w-4 h-4 text-white dark:text-zinc-900 flex-shrink-0" />
              ) : (
                <Square className="w-4 h-4 text-zinc-400 flex-shrink-0" />
              )}
              <span className={item.completed ? 'line-through opacity-80' : 'font-semibold'}>
                {item.label}
              </span>
            </div>

            <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-zinc-800 text-zinc-200 dark:bg-zinc-200 dark:text-zinc-800 font-bold">
              +{item.impact_score} pts
            </span>
          </div>
        ))}
      </div>

    </div>
  );
};
