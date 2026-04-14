import { create } from 'zustand';

export const useIntelligenceStore = create((set) => ({
  // --- AI WELLNESS RADAR (NLP) ---
  wellnessAnalytics: [
    { id: 'WL-01', student: 'Alice Cooper', sentiment: 'Positive', riskScore: 5, lastScan: '2024-03-12' },
    { id: 'WL-02', student: 'Bob Marley', sentiment: 'Struggling', riskScore: 68, lastScan: '2024-03-12' },
    { id: 'WL-03', student: 'Charlie Puth', sentiment: 'Neutral', riskScore: 22, lastScan: '2024-03-11' },
  ],

  // --- REAL-TIME GPS (SOCKET SIM) ---
  busRoutes: [
    { id: 'BUS-01', route: 'North Axis', lat: 28.6139, lng: 77.2090, speed: '45 km/h', status: 'Live' },
    { id: 'BUS-02', route: 'West Corridor', lat: 28.6250, lng: 77.1000, speed: '0 km/h', status: 'Idle' },
  ],

  // --- REPORT QUEUE (BACKGROUND PDF) ---
  reportQueue: [],

  // --- ACTIONS ---
  
  // AI Sentiment Pulse
  runWellnessScan: (studentId) => set((state) => {
    const updated = state.wellnessAnalytics.map(w => {
      if (w.student.includes(studentId)) {
        return { ...w, lastScan: new Date().toISOString().split('T')[0], riskScore: Math.floor(Math.random() * 100) };
      }
      return w;
    });
    return { wellnessAnalytics: updated };
  }),

  // GPS Tick (Simulate real-time movement)
  tickGPS: () => set((state) => ({
    busRoutes: state.busRoutes.map(b => b.status === 'Live' ? ({
      ...b,
      lat: b.lat + (Math.random() - 0.5) * 0.001,
      lng: b.lng + (Math.random() - 0.5) * 0.001,
      speed: `${Math.floor(Math.random() * 20) + 30} km/h`
    }) : b)
  })),

  // Background Report Protocol
  queueReport: (title) => set((state) => ({
    reportQueue: [...state.reportQueue, { id: `AUD-${Date.now()}`, title, progress: 0, status: 'Initializing' }]
  })),

  updateReportProgress: (id, progress, status) => set((state) => ({
    reportQueue: state.reportQueue.map(r => r.id === id ? { ...r, progress, status } : r)
  }))
}));
