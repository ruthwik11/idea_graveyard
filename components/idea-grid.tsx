'use client';

import { Idea } from '@/app/app/page';

interface IdeaGridProps {
  ideas: Idea[];
  onCardClick: (idea: Idea) => void;
}

const getStatusColor = (status: string) => {
  switch (status) {
    case 'REVIVING':
      return 'text-[#B8FF47] border-[#B8FF47]';
    case 'NEW':
      return 'text-gray-400 border-gray-400';
    case 'BURIED':
    default:
      return 'text-gray-500 border-gray-500';
  }
};

export default function IdeaGrid({ ideas, onCardClick }: IdeaGridProps) {
  if (ideas.length === 0) {
    return (
      <section className="px-8 py-12">
        <p className="text-gray-600 text-sm font-light tracking-widest uppercase text-center py-16">
          No ideas buried yet. Drop one above.
        </p>
      </section>
    );
  }

  return (
    <section className="px-8 py-12">
      <div className="grid grid-cols-3 gap-6">
        {ideas.map((idea) => (
          <div
            key={idea.id}
            onClick={() => onCardClick(idea)}
            className="box-border border border-white px-7 py-6 group hover:border-lime-400 transition-colors cursor-pointer"
            style={{
              transform: `rotate(${idea.rotation}deg)`,
              backgroundColor: 'transparent',
            }}
          >
            <h3
              className="text-lg font-bold mb-4 text-white group-hover:text-lime-400 transition-colors"
              style={{ fontWeight: 700 }}
            >
              {idea.title}
            </h3>
            <div className="flex items-center justify-between gap-4">
              <p className="text-xs text-gray-500 font-light shrink-0" style={{ fontWeight: 300 }}>
                {idea.date}
              </p>
              <span
                className={`text-xs font-light border px-3 py-1 shrink-0 ${getStatusColor(idea.status)}`}
                style={{ fontWeight: 300 }}
              >
                {idea.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
