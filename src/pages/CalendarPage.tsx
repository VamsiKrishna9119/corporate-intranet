import { useState } from 'react';
import { CalendarDays, ChevronLeft, ChevronRight, MapPin, Clock, Users, Check } from 'lucide-react';
import { EVENTS } from '../data';
import { getUserById } from '../data';
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isSameDay, parseISO, isAfter, addMonths, subMonths } from 'date-fns';
import toast from 'react-hot-toast';

const TYPE_ICONS: Record<string, string> = {
  company: '🏢', team: '👥', holiday: '🎉', training: '📚', social: '🌟', milestone: '🚀',
};

export default function CalendarPage() {
  const [view, setView] = useState<'month' | 'list'>('month');
  const [currentMonth, setCurrentMonth] = useState(new Date(2026, 4, 1));
  const [selected, setSelected] = useState<string | null>(null);

  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(currentMonth);
  const days = eachDayOfInterval({ start: monthStart, end: monthEnd });

  const getEventsForDay = (day: Date) => EVENTS.filter(e => isSameDay(parseISO(e.date), day));

  const upcoming = EVENTS.filter(e => isAfter(parseISO(e.date), new Date())).sort((a, b) => a.date.localeCompare(b.date));
  const selectedEvent = selected ? EVENTS.find(e => e.id === selected) : null;

  const handleRsvp = (status: 'going' | 'maybe' | 'notGoing') => {
    toast.success(`RSVP updated: ${status === 'going' ? '✅ Going' : status === 'maybe' ? '🤔 Maybe' : '❌ Not Going'}`);
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-rose-100 rounded-xl flex items-center justify-center">
            <CalendarDays size={18} className="text-rose-600" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-900">Engagement Calendar</h1>
            <p className="text-slate-500 text-sm">Company events, team activities, and milestones</p>
          </div>
        </div>
        <div className="flex gap-1 bg-slate-100 p-1 rounded-lg">
          {(['month', 'list'] as const).map(v => (
            <button key={v} onClick={() => setView(v)} className={`px-3 py-1 rounded-md text-xs font-medium transition-all ${view === v ? 'bg-white shadow-sm text-slate-800' : 'text-slate-500'}`}>
              {v === 'month' ? '📅 Month' : '📋 List'}
            </button>
          ))}
        </div>
      </div>

      <div className={`${selectedEvent ? 'grid lg:grid-cols-3 gap-5' : ''}`}>
        <div className={selectedEvent ? 'lg:col-span-2' : ''}>
          {view === 'month' ? (
            <div className="card p-4">
              {/* Month nav */}
              <div className="flex items-center justify-between mb-4">
                <button onClick={() => setCurrentMonth(subMonths(currentMonth, 1))} className="p-1.5 rounded-lg hover:bg-slate-100">
                  <ChevronLeft size={16} className="text-slate-500" />
                </button>
                <h2 className="font-semibold text-slate-800">{format(currentMonth, 'MMMM yyyy')}</h2>
                <button onClick={() => setCurrentMonth(addMonths(currentMonth, 1))} className="p-1.5 rounded-lg hover:bg-slate-100">
                  <ChevronRight size={16} className="text-slate-500" />
                </button>
              </div>

              {/* Day names */}
              <div className="grid grid-cols-7 gap-1 mb-2">
                {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => (
                  <div key={d} className="text-center text-xs font-medium text-slate-400 py-1">{d}</div>
                ))}
              </div>

              {/* Days */}
              <div className="grid grid-cols-7 gap-1">
                {/* Empty cells before month start */}
                {Array.from({ length: monthStart.getDay() }).map((_, i) => (
                  <div key={`empty-${i}`} />
                ))}
                {days.map(day => {
                  const dayEvents = getEventsForDay(day);
                  const isToday = isSameDay(day, new Date());
                  return (
                    <div
                      key={day.toISOString()}
                      className={`min-h-[52px] p-1 rounded-lg cursor-pointer transition-colors ${isToday ? 'bg-brand-50 border border-brand-200' : 'hover:bg-slate-50'}`}
                    >
                      <p className={`text-xs font-medium mb-0.5 text-center ${isToday ? 'text-brand-600' : isSameMonth(day, currentMonth) ? 'text-slate-700' : 'text-slate-300'}`}>
                        {format(day, 'd')}
                      </p>
                      <div className="space-y-0.5">
                        {dayEvents.slice(0, 2).map(e => (
                          <div
                            key={e.id}
                            onClick={() => setSelected(e.id === selected ? null : e.id)}
                            className="text-[9px] px-1 py-0.5 rounded text-white truncate cursor-pointer font-medium"
                            style={{ backgroundColor: e.color }}
                          >
                            {e.title}
                          </div>
                        ))}
                        {dayEvents.length > 2 && (
                          <p className="text-[9px] text-slate-400 text-center">+{dayEvents.length - 2}</p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Legend */}
              <div className="flex flex-wrap gap-3 mt-4 pt-3 border-t border-slate-100">
                {Object.entries(TYPE_ICONS).map(([type, icon]) => (
                  <span key={type} className="flex items-center gap-1 text-xs text-slate-500">
                    {icon} {type.charAt(0).toUpperCase() + type.slice(1)}
                  </span>
                ))}
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              {upcoming.map(e => (
                <EventCard key={e.id} event={e} onClick={() => setSelected(e.id === selected ? null : e.id)} selected={selected === e.id} />
              ))}
            </div>
          )}
        </div>

        {/* Event detail panel */}
        {selectedEvent && (
          <div className="card p-5 h-fit lg:sticky lg:top-20 animate-slide-up">
            <div className="flex items-start justify-between mb-3">
              <span
                className="w-3 h-3 rounded-full mt-1 flex-shrink-0"
                style={{ backgroundColor: selectedEvent.color }}
              />
              <button onClick={() => setSelected(null)} className="text-slate-400 hover:text-slate-600 ml-auto">
                <ChevronLeft size={16} /> <span className="sr-only">Close</span>
              </button>
            </div>
            <h3 className="font-semibold text-slate-800 mb-1">{selectedEvent.title}</h3>
            <p className="text-xs text-slate-500 mb-3">{selectedEvent.description}</p>

            <div className="space-y-2 text-xs text-slate-500">
              <div className="flex items-center gap-2">
                <CalendarDays size={12} className="text-slate-400" />
                <span>{format(parseISO(selectedEvent.date), 'EEEE, MMMM d, yyyy')}</span>
              </div>
              {selectedEvent.time && (
                <div className="flex items-center gap-2">
                  <Clock size={12} className="text-slate-400" />
                  <span>{selectedEvent.time}</span>
                </div>
              )}
              {selectedEvent.location && (
                <div className="flex items-center gap-2">
                  <MapPin size={12} className="text-slate-400" />
                  <span>{selectedEvent.location}</span>
                </div>
              )}
            </div>

            {selectedEvent.rsvp && (
              <div className="mt-4">
                <p className="text-xs font-medium text-slate-600 mb-2">Your RSVP</p>
                <div className="flex gap-2">
                  <button onClick={() => handleRsvp('going')} className="flex-1 py-1.5 rounded-lg text-xs font-medium bg-emerald-100 text-emerald-700 hover:bg-emerald-200 transition-colors flex items-center justify-center gap-1">
                    <Check size={11} /> Going
                  </button>
                  <button onClick={() => handleRsvp('maybe')} className="flex-1 py-1.5 rounded-lg text-xs font-medium bg-amber-100 text-amber-700 hover:bg-amber-200 transition-colors">
                    Maybe
                  </button>
                  <button onClick={() => handleRsvp('notGoing')} className="flex-1 py-1.5 rounded-lg text-xs font-medium bg-slate-100 text-slate-600 hover:bg-slate-200 transition-colors">
                    Skip
                  </button>
                </div>

                <div className="mt-3 grid grid-cols-3 gap-2 text-center">
                  <div className="bg-emerald-50 rounded-lg p-2">
                    <p className="text-sm font-bold text-emerald-700">{selectedEvent.rsvp.going.length}</p>
                    <p className="text-[10px] text-emerald-600">Going</p>
                  </div>
                  <div className="bg-amber-50 rounded-lg p-2">
                    <p className="text-sm font-bold text-amber-700">{selectedEvent.rsvp.maybe.length}</p>
                    <p className="text-[10px] text-amber-600">Maybe</p>
                  </div>
                  <div className="bg-slate-50 rounded-lg p-2">
                    <p className="text-sm font-bold text-slate-600">{selectedEvent.rsvp.notGoing.length}</p>
                    <p className="text-[10px] text-slate-500">Skip</p>
                  </div>
                </div>

                {/* Attendees */}
                {selectedEvent.rsvp.going.length > 0 && (
                  <div className="mt-3">
                    <p className="text-xs text-slate-400 mb-1.5 flex items-center gap-1"><Users size={11} /> Attendees</p>
                    <div className="flex -space-x-1.5">
                      {selectedEvent.rsvp.going.slice(0, 8).map(uid => {
                        const u = getUserById(uid);
                        return <img key={uid} src={u?.avatar} alt={u?.name} className="w-6 h-6 rounded-full border border-white" title={u?.name} />;
                      })}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>

      {/* All upcoming in list below when in month view */}
      {view === 'month' && (
        <div className="space-y-3">
          <h2 className="text-sm font-semibold text-slate-600">Upcoming Events</h2>
          {upcoming.slice(0, 5).map(e => (
            <EventCard key={e.id} event={e} onClick={() => setSelected(e.id === selected ? null : e.id)} selected={selected === e.id} />
          ))}
        </div>
      )}
    </div>
  );
}

function EventCard({ event: e, onClick, selected }: { event: typeof EVENTS[0]; onClick: () => void; selected: boolean }) {
  return (
    <div
      onClick={onClick}
      className={`card p-4 cursor-pointer transition-all border-l-4 ${selected ? 'shadow-card-hover' : 'hover:shadow-card-hover'}`}
      style={{ borderLeftColor: e.color }}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span>{TYPE_ICONS[e.type]}</span>
            <h3 className="font-medium text-slate-800 text-sm">{e.title}</h3>
          </div>
          <div className="flex items-center gap-3 text-xs text-slate-400 flex-wrap">
            <span className="flex items-center gap-1">
              <CalendarDays size={11} />
              {format(parseISO(e.date), 'MMM d, yyyy')}
              {e.endDate && ` – ${format(parseISO(e.endDate), 'MMM d')}`}
            </span>
            {e.time && <span className="flex items-center gap-1"><Clock size={11} />{e.time.split('–')[0]}</span>}
            {e.location && <span className="flex items-center gap-1"><MapPin size={11} />{e.location}</span>}
          </div>
        </div>
        {e.rsvp && (
          <div className="text-right text-xs flex-shrink-0">
            <p className="font-semibold text-emerald-600">{e.rsvp.going.length} going</p>
          </div>
        )}
      </div>
    </div>
  );
}
