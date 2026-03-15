'use client';

import { Idea } from '@/app/app/page';

interface RecentlyExhumedProps {
  ideas: Idea[];
  onCardClick: (idea: Idea) => void;
}

export default function RecentlyExhumed({ ideas, onCardClick }: RecentlyExhumedProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'REVIVING':
        return 'text-[#B8FF47]';
      case 'NEW':
        return 'text-gray-400';
      default:
        return 'text-gray-500';
    }
  };

  return (
    <section className="px-8 py-12 border-b border-gray-800">
      <h2 className="text-xl font-bold mb-6 tracking-tight" style={{ fontWeight: 700 }}>
        Recently Exhumed
      </h2>
      <div className="flex gap-4 overflow-x-auto pb-4">
        {ideas.map((idea) => (
          <div
            key={idea.id}
            onClick={() => onCardClick(idea)}
            className="box-border flex-shrink-0 w-72 border border-white border-l-4 border-l-[#B8FF47] px-7 py-6 transition-all group cursor-pointer hover:border-lime-400"
            style={{
              transform: `rotate(${idea.rotation}deg)`,
              minWidth: '288px',
            }}
          >
            <h3
              className="text-lg font-bold mb-2 group-hover:text-lime-400 transition-colors"
              style={{ fontWeight: 700 }}
            >
              {idea.title}
            </h3>
            <div className="flex justify-between items-center gap-4">
              <p className="text-xs text-gray-500 font-light shrink-0" style={{ fontWeight: 300 }}>
                {idea.date}
              </p>
              <span className={`text-xs font-light shrink-0 ${getStatusColor(idea.status)}`} style={{ fontWeight: 300 }}>
                {idea.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
