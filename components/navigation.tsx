import Link from 'next/link';

export default function Navigation() {
  return (
    <nav className="flex items-center justify-between px-8 py-6 border-b border-gray-800">
      <Link href="/app" className="text-2xl font-bold tracking-tight" style={{ fontWeight: 700 }}>
        IDEA GRAVEYARD
      </Link>
      <div className="flex gap-8">
        <button className="text-sm font-light hover:text-lime-400 transition-colors" style={{ fontWeight: 300 }}>
          New Idea
        </button>
        <button className="text-sm font-light hover:text-lime-400 transition-colors" style={{ fontWeight: 300 }}>
          Upload
        </button>
        <button className="text-sm font-light hover:text-lime-400 transition-colors" style={{ fontWeight: 300 }}>
          Filter
        </button>
      </div>
    </nav>
  );
}
