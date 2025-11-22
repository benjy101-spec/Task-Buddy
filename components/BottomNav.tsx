import React from 'react';
import { ViewState } from '../types';

interface BottomNavProps {
  currentView: ViewState;
  onNavigate: (view: ViewState) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({ currentView, onNavigate }) => {
  const navItems = [
    { view: ViewState.HOME, icon: 'fa-house', label: 'Home' },
    { view: ViewState.AI_ASSISTANT, icon: 'fa-wand-magic-sparkles', label: 'AI Assistant' },
    { view: ViewState.TRACKING, icon: 'fa-map-location-dot', label: 'Activity' },
    { view: ViewState.PROFILE, icon: 'fa-user', label: 'Account' },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-6 py-3 flex justify-between items-center z-50 pb-safe">
      {navItems.map((item) => (
        <button
          key={item.view}
          onClick={() => onNavigate(item.view)}
          className={`flex flex-col items-center gap-1 transition-colors ${
            currentView === item.view ? 'text-brand-600' : 'text-gray-400 hover:text-gray-600'
          }`}
        >
          <i className={`fa-solid ${item.icon} text-lg ${currentView === item.view ? 'animate-pulse' : ''}`}></i>
          <span className="text-[10px] font-medium">{item.label}</span>
        </button>
      ))}
    </div>
  );
};