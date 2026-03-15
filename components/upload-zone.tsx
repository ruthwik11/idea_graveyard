'use client';

import { useState, useRef } from 'react';

export interface UploadIdea {
  title: string;
  description: string;
  attachedFileName?: string;
}

interface UploadZoneProps {
  onUpload: (idea: UploadIdea) => void;
}

export default function UploadZone({ onUpload }: UploadZoneProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [attachedFileName, setAttachedFileName] = useState<string | null>(null);
  const [isDragActive, setIsDragActive] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setIsDragActive(true);
    } else if (e.type === 'dragleave') {
      setIsDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(false);

    if (title.trim()) {
      onUpload({ title, description, attachedFileName: attachedFileName ?? undefined });
      setTitle('');
      setDescription('');
      setAttachedFileName(null);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (title.trim()) {
      onUpload({ title, description, attachedFileName: attachedFileName ?? undefined });
      setTitle('');
      setDescription('');
      setAttachedFileName(null);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) setAttachedFileName(file.name);
    e.target.value = '';
  };

  return (
    <section className="px-8 py-12 border-b border-gray-800">
      <form onSubmit={handleSubmit}>
        <div
          className={`border-2 border-dashed p-12 text-center cursor-pointer transition-all`}
          style={{
            borderColor: '#B8FF47',
            ...(isDragActive ? { backgroundColor: 'rgba(184, 255, 71, 0.05)' } : {}),
          }}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
        >
          <div className="mb-6">
            <input
              type="text"
              placeholder="Idea Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full bg-transparent text-2xl text-center text-white placeholder-gray-600 outline-none font-bold mb-4"
              style={{ fontFamily: 'var(--font-space-grotesk, "Space Grotesk", sans-serif)', fontWeight: 700 }}
            />
            <input
              type="text"
              placeholder="Brief description (optional)"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full bg-transparent text-center text-gray-400 placeholder-gray-700 outline-none font-light"
              style={{ fontFamily: 'var(--font-space-grotesk, "Space Grotesk", sans-serif)', fontWeight: 300 }}
            />
          </div>

          {/* File upload */}
          <div className="mb-4">
            <input
              ref={fileInputRef}
              type="file"
              className="hidden"
              onChange={handleFileChange}
              aria-hidden
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="px-4 py-2 text-sm transition-colors"
              style={{
                fontFamily: 'var(--font-space-grotesk, "Space Grotesk", sans-serif)',
                backgroundColor: 'transparent',
                border: '1px solid #B8FF47',
                color: '#B8FF47',
                borderRadius: 0,
              }}
            >
              + Attach File
            </button>
            {attachedFileName && (
              <p className="mt-2 text-sm text-gray-400" style={{ fontFamily: 'var(--font-space-grotesk, "Space Grotesk", sans-serif)' }}>
                {attachedFileName}
              </p>
            )}
          </div>

          <p className="text-gray-400 font-light mb-4" style={{ fontWeight: 300 }}>
            Drop idea here or click to add
          </p>
          <button
            type="submit"
            className="text-lime-400 font-light hover:text-white transition-colors"
            style={{ fontWeight: 300 }}
          >
            Submit Idea
          </button>
        </div>
      </form>
    </section>
  );
}
