'use client';

import { useState } from 'react';
import Navigation from '@/components/navigation';
import Hero from '@/components/hero';
import RecentlyExhumed from '@/components/recently-exhumed';
import IdeaGrid from '@/components/idea-grid';
import UploadZone, { type UploadIdea } from '@/components/upload-zone';
import IdeaDetail from '@/components/idea-detail';

export interface Idea {
  id: number;
  title: string;
  date: string;
  status: 'NEW' | 'REVIVING' | 'BURIED';
  rotation: number;
  description?: string;
  attachedFileName?: string;
}

export default function AppPage() {
  const [ideas, setIdeas] = useState<Idea[]>([]);
  const [selectedIdea, setSelectedIdea] = useState<Idea | null>(null);

  const recentIdeas = ideas.slice(0, 5);

  const handleUpload = (idea: UploadIdea) => {
    const newIdea: Idea = {
      id: Math.max(...ideas.map(i => i.id), 0) + 1,
      title: idea.title,
      date: new Date().toISOString().split('T')[0],
      status: 'NEW',
      rotation: (Math.random() - 0.5) * 2,
      description: idea.description,
      attachedFileName: idea.attachedFileName,
    };
    setIdeas([newIdea, ...ideas]);
  };

  const handleUpdateStatus = (id: number, status: Idea['status']) => {
    setIdeas((prev) =>
      prev.map((i) => (i.id === id ? { ...i, status } : i))
    );
    setSelectedIdea((prev) =>
      prev && prev.id === id ? { ...prev, status } : prev
    );
  };

  const handleDeleteIdea = (id: number) => {
    setIdeas((prev) => prev.filter((i) => i.id !== id));
    setSelectedIdea(null);
  };

  return (
    <div className="min-h-screen bg-black text-white">
      <Navigation />
      <Hero />
      {ideas.length > 0 && <RecentlyExhumed ideas={recentIdeas} onCardClick={setSelectedIdea} />}
      <UploadZone onUpload={handleUpload} />
      <IdeaGrid ideas={ideas} onCardClick={setSelectedIdea} />
      {selectedIdea && (
        <IdeaDetail
          idea={selectedIdea}
          onClose={() => setSelectedIdea(null)}
          onDelete={handleDeleteIdea}
          onUpdateStatus={handleUpdateStatus}
        />
      )}
    </div>
  );
}
