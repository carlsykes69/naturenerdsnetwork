
import React, { useState } from 'react';

interface FieldTripEvent {
  id: string;
  title: string;
  date: string;
  location: string;
  type: 'In-person' | 'Online' | 'Volunteer';
  members: number;
  image: string;
}

const FieldTrips: React.FC = () => {
  const [viewMode, setViewMode] = useState<'list' | 'calendar'>('list');
  const [userRsvps, setUserRsvps] = useState<Set<string>>(new Set());
  const [showAddForm, setShowAddForm] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  const [events, setEvents] = useState<FieldTripEvent[]>([
    { 
      id: 'e1', 
      title: 'Morning Dawn Chorus Walk', 
      date: 'Oct 12, 06:00 AM', 
      location: 'Richmond Park', 
      type: 'In-person', 
      members: 12,
      image: 'https://images.unsplash.com/photo-1444464666168-49d633b867ad?auto=format&fit=crop&q=80&w=400'
    },
    { 
      id: 'e2', 
      title: 'Autumn Fungi Identification', 
      date: 'Oct 15, 10:00 AM', 
      location: 'Virtual Workshop', 
      type: 'Online', 
      members: 84,
      image: 'https://images.unsplash.com/photo-1501854140801-50d01698950b?auto=format&fit=crop&q=80&w=400'
    },
    { 
      id: 'e3', 
      title: 'River Restoration Project Meetup', 
      date: 'Oct 20, 09:30 AM', 
      location: 'Cotswolds', 
      type: 'Volunteer', 
      members: 25,
      image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=400'
    },
  ]);

  const [newTrip, setNewTrip] = useState({
    title: '',
    date: '',
    location: '',
    type: 'In-person' as FieldTripEvent['type']
  });

  const handleRsvp = (id: string) => {
    const isAlreadyRsvpd = userRsvps.has(id);
    const newRsvps = new Set(userRsvps);
    
    if (isAlreadyRsvpd) {
      newRsvps.delete(id);
      setEvents(prev => prev.map(e => e.id === id ? { ...e, members: e.members - 1 } : e));
      showFeedback('RSVP Cancelled');
    } else {
      newRsvps.add(id);
      setEvents(prev => prev.map(e => e.id === id ? { ...e, members: e.members + 1 } : e));
      showFeedback('Spot Reserved! See you there.');
    }
    setUserRsvps(newRsvps);
  };

  const showFeedback = (msg: string) => {
    setFeedback(msg);
    setTimeout(() => setFeedback(null), 3000);
  };

  const handleAddTrip = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTrip.title || !newTrip.date) return;

    const trip: FieldTripEvent = {
      id: 'e-' + Date.now(),
      ...newTrip,
      members: 1,
      image: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&q=80&w=400'
    };

    setEvents(prev => [trip, ...prev]);
    setUserRsvps(prev => new Set(prev).add(trip.id));
    setNewTrip({ title: '', date: '', location: '', type: 'In-person' });
    setShowAddForm(false);
    showFeedback('Trip listed successfully!');
  };

  return (
    <div className="space-y-12 pb-20 animate-in fade-in duration-500">
      {/* Toast Feedback */}
      {feedback && (
        <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 px-6 py-3 bg-emerald-900 text-white rounded-full shadow-2xl font-bold flex items-center gap-3 animate-in slide-in-from-bottom-4 duration-300">
          <span>🌿</span> {feedback}
        </div>
      )}

      <div className="flex flex-col md:flex-row justify-between items-end gap-6">
        <div>
          <h2 className="text-4xl font-bold text-emerald-900">Field Trips</h2>
          <p className="text-emerald-700 text-lg mt-2">Join fellow nerds for real-world adventures and online learning.</p>
        </div>
        <div className="flex gap-2 p-1 bg-emerald-50 rounded-2xl border border-emerald-100">
          <button 
            onClick={() => setViewMode('list')}
            className={`px-6 py-2 rounded-xl font-bold transition-all ${viewMode === 'list' ? 'bg-emerald-900 text-white shadow-md' : 'text-emerald-700 hover:bg-emerald-100'}`}
          >
            List View
          </button>
          <button 
            onClick={() => setViewMode('calendar')}
            className={`px-6 py-2 rounded-xl font-bold transition-all ${viewMode === 'calendar' ? 'bg-emerald-900 text-white shadow-md' : 'text-emerald-700 hover:bg-emerald-100'}`}
          >
            Calendar
          </button>
        </div>
      </div>

      {viewMode === 'list' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {events.map((event) => {
            const isRsvpd = userRsvps.has(event.id);
            return (
              <div key={event.id} className="group bg-white rounded-[2.5rem] border border-emerald-50 shadow-sm overflow-hidden flex flex-col hover:shadow-xl hover:border-emerald-100 transition-all duration-500">
                <div className="relative h-48 overflow-hidden">
                  <img src={event.image} alt="" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
                    <span className={`text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-full backdrop-blur-md border border-white/20 text-white ${event.type === 'Online' ? 'bg-blue-500/40' : event.type === 'Volunteer' ? 'bg-orange-500/40' : 'bg-emerald-500/40'}`}>
                      {event.type}
                    </span>
                    <span className="text-[10px] text-white/90 font-bold uppercase bg-white/10 px-2 py-1 rounded-lg backdrop-blur-sm">
                      {event.members} Going
                    </span>
                  </div>
                </div>
                
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="text-xl font-bold text-emerald-900 mb-4 leading-tight group-hover:text-emerald-700 transition-colors">
                    {event.title}
                  </h3>
                  
                  <div className="space-y-3 mt-auto">
                    <div className="flex items-center gap-3 text-sm text-emerald-700">
                      <div className="w-8 h-8 rounded-lg bg-emerald-50 flex items-center justify-center text-lg">📅</div>
                      <span className="font-medium">{event.date}</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm text-emerald-700">
                      <div className="w-8 h-8 rounded-lg bg-emerald-50 flex items-center justify-center text-lg">📍</div>
                      <span className="font-medium">{event.location}</span>
                    </div>
                  </div>

                  <div className="mt-8 flex gap-3">
                    <button 
                      onClick={() => handleRsvp(event.id)}
                      className={`flex-1 py-4 rounded-2xl font-bold transition-all transform active:scale-95 shadow-lg ${
                        isRsvpd 
                        ? 'bg-emerald-50 text-emerald-800 border-2 border-emerald-100' 
                        : 'bg-emerald-900 text-white hover:bg-emerald-800 shadow-emerald-900/10'
                      }`}
                    >
                      {isRsvpd ? '✓ Going' : 'RSVP Now'}
                    </button>
                    <button 
                      className="w-14 h-14 bg-emerald-50 text-emerald-700 rounded-2xl flex items-center justify-center hover:bg-emerald-100 transition-colors group/btn"
                      title="Share trip"
                    >
                      <span className="group-hover/btn:scale-125 transition-transform text-xl">🐿️</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="bg-white rounded-[3rem] p-12 border border-emerald-100 text-center space-y-6">
          <div className="text-6xl mx-auto w-24 h-24 bg-emerald-50 rounded-full flex items-center justify-center animate-pulse">
            📅
          </div>
          <h3 className="text-2xl font-bold text-emerald-900">Monthly Sighting Calendar</h3>
          <p className="text-emerald-700 max-w-md mx-auto">
            Our interactive map-based calendar is getting ready for the winter migration.
            Check back soon for the visual timeline!
          </p>
          <button 
            onClick={() => setViewMode('list')}
            className="px-8 py-3 bg-emerald-900 text-white rounded-full font-bold hover:bg-emerald-800"
          >
            Switch to List View
          </button>
        </div>
      )}

      {/* List a Trip CTA / Form */}
      <section className="relative overflow-hidden bg-emerald-50 rounded-[3rem] p-12 border border-emerald-100">
        <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-100/40 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl pointer-events-none"></div>
        <div className="relative z-10 flex flex-col items-center text-center">
          <h3 className="text-3xl font-bold text-emerald-900 mb-4">Hosting a Trip?</h3>
          <p className="text-emerald-700 mb-8 max-w-xl text-lg">
            Gather your local nerd community. Create a walk, a virtual talk, or a volunteering day to help our wild spaces.
          </p>
          
          {showAddForm ? (
            <form onSubmit={handleAddTrip} className="w-full max-w-lg bg-white p-8 rounded-3xl shadow-xl border border-emerald-100 space-y-4 animate-in zoom-in-95 duration-300">
              <div className="space-y-1 text-left">
                <label className="text-[10px] font-bold text-emerald-500 uppercase tracking-widest px-1">Trip Name</label>
                <input 
                  type="text" 
                  value={newTrip.title}
                  onChange={e => setNewTrip(p => ({ ...p, title: e.target.value }))}
                  placeholder="e.g. Rare Orchid Hunt"
                  className="w-full p-4 bg-emerald-50/50 rounded-xl outline-none focus:ring-2 focus:ring-emerald-500/20 border border-emerald-50 text-emerald-900"
                  required
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1 text-left">
                  <label className="text-[10px] font-bold text-emerald-500 uppercase tracking-widest px-1">Date & Time</label>
                  <input 
                    type="text" 
                    value={newTrip.date}
                    onChange={e => setNewTrip(p => ({ ...p, date: e.target.value }))}
                    placeholder="Oct 25, 2:00 PM"
                    className="w-full p-4 bg-emerald-50/50 rounded-xl outline-none focus:ring-2 focus:ring-emerald-500/20 border border-emerald-50 text-emerald-900"
                    required
                  />
                </div>
                <div className="space-y-1 text-left">
                  <label className="text-[10px] font-bold text-emerald-500 uppercase tracking-widest px-1">Location</label>
                  <input 
                    type="text" 
                    value={newTrip.location}
                    onChange={e => setNewTrip(p => ({ ...p, location: e.target.value }))}
                    placeholder="The Woods"
                    className="w-full p-4 bg-emerald-50/50 rounded-xl outline-none focus:ring-2 focus:ring-emerald-500/20 border border-emerald-50 text-emerald-900"
                  />
                </div>
              </div>
              <div className="space-y-1 text-left">
                <label className="text-[10px] font-bold text-emerald-500 uppercase tracking-widest px-1">Trip Type</label>
                <select 
                  value={newTrip.type}
                  onChange={e => setNewTrip(p => ({ ...p, type: e.target.value as FieldTripEvent['type'] }))}
                  className="w-full p-4 bg-emerald-50/50 rounded-xl outline-none focus:ring-2 focus:ring-emerald-500/20 border border-emerald-50 text-emerald-900 appearance-none"
                >
                  <option value="In-person">In-person Walk</option>
                  <option value="Online">Virtual Workshop</option>
                  <option value="Volunteer">Conservation/Volunteer</option>
                </select>
              </div>
              <div className="pt-4 flex gap-3">
                <button 
                  type="submit"
                  className="flex-1 py-4 bg-emerald-600 text-white rounded-2xl font-bold hover:bg-emerald-700 shadow-lg shadow-emerald-600/20 transition-all"
                >
                  Publish Trip
                </button>
                <button 
                  type="button"
                  onClick={() => setShowAddForm(false)}
                  className="px-6 py-4 bg-white text-emerald-600 rounded-2xl font-bold border border-emerald-100 hover:bg-emerald-50"
                >
                  Cancel
                </button>
              </div>
            </form>
          ) : (
            <button 
              onClick={() => setShowAddForm(true)}
              className="px-10 py-5 bg-emerald-600 text-white rounded-3xl font-bold text-xl hover:bg-emerald-700 shadow-2xl shadow-emerald-600/30 transition-all hover:-translate-y-1 active:scale-95 flex items-center gap-3"
            >
              <span>🎒</span> List a Field Trip
            </button>
          )}
        </div>
      </section>
    </div>
  );
};

export default FieldTrips;
