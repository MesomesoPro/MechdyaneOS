
import React, { useState, useRef, useEffect } from 'react';

interface WindowProps {
  title: string;
  icon: string;
  children: React.ReactNode;
  onClose: () => void;
  onMinimize: () => void;
  onFocus: () => void;
  zIndex: number;
  isActive: boolean;
}

const Window: React.FC<WindowProps> = ({ title, icon, children, onClose, onMinimize, onFocus, zIndex, isActive }) => {
  const [pos, setPos] = useState({ x: 100 + zIndex * 2, y: 50 + zIndex * 2 });
  const [isDragging, setIsDragging] = useState(false);
  const dragStart = useRef({ x: 0, y: 0 });

  const handleMouseDown = (e: React.MouseEvent) => {
    onFocus();
    setIsDragging(true);
    dragStart.current = {
      x: e.clientX - pos.x,
      y: e.clientY - pos.y
    };
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging) return;
      setPos({
        x: e.clientX - dragStart.current.x,
        y: e.clientY - dragStart.current.y
      });
    };

    const handleMouseUp = () => setIsDragging(false);

    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
    }

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging]);

  return (
    <div 
      className={`absolute flex flex-col glass rounded-xl border border-white/10 shadow-2xl overflow-hidden transition-shadow ${isActive ? 'ring-1 ring-blue-500/50 shadow-blue-500/10' : ''}`}
      style={{ 
        width: '900px', 
        height: '600px', 
        left: `${pos.x}px`, 
        top: `${pos.y}px`, 
        zIndex 
      }}
      onMouseDown={onFocus}
    >
      {/* Title Bar */}
      <div 
        className="h-10 flex items-center justify-between px-4 bg-white/5 border-b border-white/10 cursor-default select-none"
        onMouseDown={handleMouseDown}
      >
        <div className="flex items-center gap-2">
          <i className={`fas ${icon} text-sm text-blue-400`}></i>
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-300">{title}</span>
        </div>
        <div className="flex items-center gap-1">
          <button 
            onClick={(e) => { e.stopPropagation(); onMinimize(); }}
            className="w-8 h-8 flex items-center justify-center rounded-md hover:bg-white/10 transition-colors"
          >
            <i className="fas fa-minus text-[10px]"></i>
          </button>
          <button 
            className="w-8 h-8 flex items-center justify-center rounded-md hover:bg-white/10 transition-colors"
          >
            <i className="far fa-square text-[10px]"></i>
          </button>
          <button 
            onClick={(e) => { e.stopPropagation(); onClose(); }}
            className="w-8 h-8 flex items-center justify-center rounded-md hover:bg-red-500/80 transition-colors group"
          >
            <i className="fas fa-times text-[10px] group-hover:text-white"></i>
          </button>
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-auto bg-[#020617]/40">
        {children}
      </div>
    </div>
  );
};

export default Window;
