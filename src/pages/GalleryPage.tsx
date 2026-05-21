import { useState } from 'react';
import { Image as ImageIcon, Heart, Search, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { GALLERY_ITEMS } from '../data';

import { useAuth } from '../contexts/AuthContext';
import { format } from 'date-fns';
import toast from 'react-hot-toast';

const EVENTS_LIST = ['all', ...Array.from(new Set(GALLERY_ITEMS.map(g => g.event)))];

export default function GalleryPage() {
  const { user } = useAuth();
  const [eventFilter, setEventFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [lightbox, setLightbox] = useState<number | null>(null);

  const filtered = GALLERY_ITEMS.filter(g => {
    const matchEvent = eventFilter === 'all' || g.event === eventFilter;
    const matchSearch = !search || g.title.toLowerCase().includes(search.toLowerCase()) || g.event.toLowerCase().includes(search.toLowerCase());
    return matchEvent && matchSearch;
  });

  const openLightbox = (idx: number) => setLightbox(idx);
  const prev = () => setLightbox(i => (i !== null ? Math.max(0, i - 1) : null));
  const next = () => setLightbox(i => (i !== null ? Math.min(filtered.length - 1, i + 1) : null));

  const currentItem = lightbox !== null ? filtered[lightbox] : null;

  return (
    <div className="space-y-5">
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 bg-pink-100 rounded-xl flex items-center justify-center">
          <ImageIcon size={18} className="text-pink-600" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-slate-900">Gallery</h1>
          <p className="text-slate-500 text-sm">Moments, milestones, and memories from across ConnectHQ</p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1 max-w-xs">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search photos..." className="input pl-8 text-sm" />
        </div>
        <div className="flex gap-1.5 overflow-x-auto pb-1">
          {EVENTS_LIST.map(ev => (
            <button
              key={ev}
              onClick={() => setEventFilter(ev)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap flex-shrink-0 transition-colors ${eventFilter === ev ? 'bg-brand-600 text-white' : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'}`}
            >
              {ev === 'all' ? 'All Events' : ev}
            </button>
          ))}
        </div>
      </div>

      <p className="text-xs text-slate-400">{filtered.length} photos</p>

      {/* Masonry-like grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
        {filtered.map((item, idx) => {
          return (
            <div
              key={item.id}
              className="group relative card overflow-hidden cursor-pointer"
              onClick={() => openLightbox(idx)}
            >
              <div className="aspect-square overflow-hidden">
                <img
                  src={item.thumbnail}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              {/* Overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex flex-col justify-end p-2.5">
                <p className="text-white text-xs font-medium line-clamp-1">{item.title}</p>
                <div className="flex items-center justify-between mt-1">
                  <span className="text-white/70 text-[10px]">{item.event}</span>
                  <div className="flex items-center gap-1 text-white/90 text-[10px]">
                    <Heart size={10} className="fill-current" />
                    {item.likes.length}
                  </div>
                </div>
              </div>
              {/* Like button */}
              <button
                onClick={e => { e.stopPropagation(); toast.success('Liked! ❤️'); }}
                className="absolute top-2 right-2 w-7 h-7 bg-white/90 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:scale-110"
              >
                <Heart size={13} className={item.likes.includes(user?.id || '') ? 'text-rose-500 fill-rose-500' : 'text-slate-500'} />
              </button>
            </div>
          );
        })}
      </div>

      {/* Lightbox */}
      {lightbox !== null && currentItem && (
        <div
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
        >
          <button onClick={e => { e.stopPropagation(); prev(); }} className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-colors z-10">
            <ChevronLeft size={20} />
          </button>
          <button onClick={e => { e.stopPropagation(); next(); }} className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-colors z-10">
            <ChevronRight size={20} />
          </button>
          <button onClick={() => setLightbox(null)} className="absolute top-4 right-4 w-8 h-8 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-colors z-10">
            <X size={16} />
          </button>

          <div className="max-w-4xl w-full" onClick={e => e.stopPropagation()}>
            <img
              src={currentItem.url}
              alt={currentItem.title}
              className="w-full max-h-[75vh] object-contain rounded-xl"
            />
            <div className="mt-4 text-white">
              <h3 className="font-semibold">{currentItem.title}</h3>
              <div className="flex items-center gap-4 mt-1 text-sm text-white/60">
                <span>{currentItem.event}</span>
                <span>·</span>
                <span>{format(new Date(currentItem.date), 'MMM d, yyyy')}</span>
                <span>·</span>
                <span className="flex items-center gap-1">
                  <Heart size={12} className="fill-white/60" />
                  {currentItem.likes.length}
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5 mt-2">
                {currentItem.tags.map(t => (
                  <span key={t} className="px-2 py-0.5 bg-white/10 rounded-full text-xs text-white/70">#{t}</span>
                ))}
              </div>
            </div>
            <p className="text-xs text-white/40 mt-2">{lightbox + 1} / {filtered.length}</p>
          </div>
        </div>
      )}
    </div>
  );
}
