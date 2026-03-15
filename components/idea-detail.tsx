'use client';

import { useEffect } from 'react';
import { Idea } from '@/app/app/page';

const STATUS_OPTIONS: Idea['status'][] = ['NEW', 'REVIVING', 'BURIED'];

interface IdeaDetailProps {
  idea: Idea;
  onClose: () => void;
  onDelete: (id: number) => void;
  onUpdateStatus: (id: number, status: Idea['status']) => void;
}

const statusEmoji: Record<string, string> = {
  BURIED: '💀',
  NEW: '✨',
  REVIVING: '⚡',
};

export default function IdeaDetail({ idea, onClose, onDelete, onUpdateStatus }: IdeaDetailProps) {
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 bg-black flex flex-col"
      style={{ animation: 'fadeIn 0.2s ease' }}
    >
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(16px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      {/* Top bar: title, delete, close */}
      <div className="flex items-center justify-between px-10 py-6 border-b border-gray-800 shrink-0">
        <span className="text-xs text-gray-600 uppercase tracking-widest font-light">
          Idea Record
        </span>
        <div className="flex items-center gap-6">
          <button
            type="button"
            onClick={() => {
              onDelete(idea.id);
              onClose();
            }}
            className="text-xs uppercase tracking-widest font-light transition-colors border border-white/30 hover:border-red-400 hover:text-red-400 px-3 py-1.5"
            style={{ fontWeight: 300, color: '#9ca3af' }}
          >
            Delete idea
          </button>
          <button
            type="button"
            onClick={onClose}
            className="p-2 transition-colors hover:opacity-80"
            style={{ color: '#B8FF47' }}
            aria-label="Close"
          >
            ✕
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col justify-center px-16 max-w-4xl overflow-auto">
        {/* Status selector - set tag when viewing card */}
        <div className="mb-8">
          <p className="text-xs text-gray-600 uppercase tracking-widest mb-3" style={{ fontWeight: 300 }}>
            Status
          </p>
          <div
            className="flex gap-0 border border-white w-fit"
            style={{ backgroundColor: '#000' }}
          >
            {STATUS_OPTIONS.map((opt) => (
              <button
                key={opt}
                type="button"
                onClick={() => onUpdateStatus(idea.id, opt)}
                className="px-5 py-2.5 text-sm font-medium transition-colors"
                style={{
                  backgroundColor: idea.status === opt ? '#B8FF47' : 'transparent',
                  color: idea.status === opt ? '#000' : '#fff',
                  borderRight: opt !== 'BURIED' ? '1px solid rgba(255,255,255,0.5)' : 'none',
                  fontWeight: 500,
                }}
              >
                {statusEmoji[opt]} {opt}
              </button>
            ))}
          </div>
        </div>

        {/* Title - large */}
        <h1
          className="text-5xl md:text-6xl mb-6 leading-tight"
          style={{ fontWeight: 700, color: '#ffffff' }}
        >
          {idea.title}
        </h1>

        {/* Date */}
        <p className="text-sm text-gray-500 mb-6" style={{ fontWeight: 300 }}>
          {idea.date}
        </p>

        {/* Divider */}
        <div className="w-16 h-px mb-8" style={{ backgroundColor: '#B8FF47' }} />

        {/* Description */}
        {idea.description ? (
          <p className="text-gray-400 text-lg leading-relaxed max-w-2xl mb-8" style={{ fontWeight: 300 }}>
            {idea.description}
          </p>
        ) : (
          <p className="text-gray-700 text-sm italic mb-8" style={{ fontWeight: 300 }}>
            No notes left behind.
          </p>
        )}

        {/* Attached file */}
        {idea.attachedFileName && (
          <div className="mb-8">
            <p className="text-xs text-gray-600 uppercase tracking-widest mb-1" style={{ fontWeight: 300 }}>
              Attached file
            </p>
            <p className="text-sm text-gray-400" style={{ fontWeight: 300 }}>
              {idea.attachedFileName}
            </p>
          </div>
        )}

        {/* Meta */}
        <div className="mt-12 flex gap-12">
          <div>
            <p className="text-xs text-gray-600 uppercase tracking-widest mb-1" style={{ fontWeight: 300 }}>
              Buried on
            </p>
            <p className="text-sm text-gray-400" style={{ fontWeight: 300 }}>
              {idea.date}
            </p>
          </div>
          <div>
            <p className="text-xs text-gray-600 uppercase tracking-widest mb-1" style={{ fontWeight: 300 }}>
              ID
            </p>
            <p className="text-sm text-gray-400 font-mono">
              #{String(idea.id).padStart(4, '0')}
            </p>
          </div>
        </div>
      </div>

      {/* Bottom hint */}
      <div className="px-10 py-4 border-t border-gray-900 shrink-0">
        <p className="text-xs text-gray-800 font-light" style={{ fontWeight: 300 }}>
          Press ESC to close
        </p>
      </div>
    </div>
  );
}
