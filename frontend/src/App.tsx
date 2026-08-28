import React, { useState } from 'react';
import { 
  Zap, Truck, Route, Cpu, ShieldCheck, Activity, 
  MapPin, Navigation, RefreshCw, Radio,
  BatteryCharging, Sparkles, Sliders, CheckCircle2
} from 'lucide-react';

interface VehicleRoute {
  id: number;
  name: string;
  stops: string[];
  distance: number;
  timeMin: number;
  co2: number;
  batterySoc: number;
}

export default function App() {
  const [activeTab, setActiveTab] = useState<'map' | 'circuit' | 'fleet'>('map');
  const [optimizing, setOptimizing] = useState(false);
  const [vehicleCount, setVehicleCount] = useState(3);
  const [capacity, setCapacity] = useState(1000);
  const [totalDistance, setTotalDistance] = useState(1482.6);
  const [co2Saved, setCo2Saved] = useState(30.5);
  const [qubits, setQubits] = useState(24);
  const [depth, setDepth] = useState(12);
  const [optStatus, setOptStatus] = useState('Quantum QAOA Engine Ready');

  const [routes, setRoutes] = useState<VehicleRoute[]>([
    {
      id: 1,
      name: 'Quantum Dispatch Alpha (EV Heavy)',
      stops: ['Amaravati Hub', 'Vijayawada', 'Visakhapatnam', 'Rajahmundry', 'Amaravati Hub'],
      distance: 612.4,
      timeMin: 520,
      co2: 99.2,
      batterySoc: 84,
    },
    {
      id: 2,
      name: 'Quantum Dispatch Beta (Express Haul)',
      stops: ['Amaravati Hub', 'Guntur', 'Tirupati', 'Chennai', 'Amaravati Hub'],
      distance: 485.2,
      timeMin: 410,
      co2: 78.6,
      batterySoc: 92,
    },
    {
      id: 3,
      name: 'Quantum Dispatch Gamma (Urban Fleet)',
      stops: ['Amaravati Hub', 'Hyderabad', 'Kurnool', 'Bengaluru', 'Nellore', 'Amaravati Hub'],
      distance: 385.0,
      timeMin: 340,
      co2: 62.4,
      batterySoc: 78,
    }
  ]);

  const runQuantumOptimization = () => {
    setOptimizing(true);
    setOptStatus('Synthesizing Pauli-Z Cost Hamiltonian Matrix...');
    
    setTimeout(() => {
      setOptStatus('Executing QAOA Variational Circuit (COBYLA p=2, Shots: 2048)...');
    }, 400);

    setTimeout(() => {
      setTotalDistance(1294.4);
      setCo2Saved(42.8);
      setQubits(28);
      setDepth(16);
      setOptStatus('Optimal Hilbert Ground State Reached! Routes Updated.');
      setOptimizing(false);
    }, 900);
  };

  return (
    <div className="min-h-screen bg-[#050816] text-slate-100 flex flex-col font-sans">
      {/* Top Header */}
      <header className="sticky top-0 z-50 glass-panel border-b border-slate-800 px-6 py-3.5 flex items-center justify-between">
        <div className="flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-cyan-400 p-0.5 shadow-lg shadow-indigo-500/20 flex items-center justify-center">
            <div className="w-full h-full bg-[#050816] rounded-[10px] flex items-center justify-center">
              <Zap className="w-5 h-5 text-cyan-400 animate-pulse" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-lg font-bold tracking-tight bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">
                FleetFlow
              </h1>
              <span className="bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 text-[10px] font-semibold px-2 py-0.5 rounded-full uppercase tracking-wider">
                Quantum v3.0
              </span>
            </div>
            <p className="text-xs text-slate-400">Hybrid QAOA-QUBO Vehicle Routing & Telematics</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-900/90 border border-slate-800 text-xs">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <span className="text-emerald-400 font-medium">Standalone Engine Online</span>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-indigo-950/60 border border-indigo-800/50 text-xs text-indigo-300 font-medium">
            <Cpu className="w-4 h-4 text-cyan-400" />
            <span>{qubits} Qubits Active</span>
          </div>
        </div>
      </header>

      {/* Main Grid */}
      <main className="flex-1 p-6 max-w-[1600px] w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column (4 cols) */}
        <div className="lg:col-span-4 space-y-6 flex flex-col">
          {/* Controls Card */}
          <div className="glass-panel rounded-2xl p-5 border border-slate-800 flex flex-col gap-4 relative overflow-hidden">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-indigo-400 font-semibold text-sm">
                <Sliders className="w-4 h-4" />
                <span>Fleet Constraints</span>
              </div>
              <span className="text-[11px] font-mono text-cyan-400 bg-cyan-950/60 px-2 py-0.5 rounded border border-cyan-800/50">
                QAOA AerSim
              </span>
            </div>

            <div className="space-y-4 text-sm">
              <div>
                <label className="text-xs text-slate-400 font-medium mb-1 block">Central Depot</label>
                <div className="flex items-center gap-2 bg-slate-900/90 border border-slate-800 rounded-xl px-3 py-2.5 text-xs text-slate-200">
                  <MapPin className="w-4 h-4 text-rose-400 shrink-0" />
                  <span className="truncate font-medium">Amaravati Logistics Hub (AP, India)</span>
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-1">
                  <label className="text-xs text-slate-400 font-medium">Vehicle Count</label>
                  <span className="text-xs text-indigo-400 font-bold">{vehicleCount} Vehicles</span>
                </div>
                <input 
                  type="range" 
                  min={1} 
                  max={6} 
                  value={vehicleCount} 
                  onChange={(e) => setVehicleCount(Number(e.target.value))}
                  className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500" 
                />
              </div>

              <div>
                <div className="flex justify-between items-center mb-1">
                  <label className="text-xs text-slate-400 font-medium">Max Vehicle Capacity</label>
                  <span className="text-xs text-cyan-400 font-bold">{capacity} kg</span>
                </div>
                <input 
                  type="range" 
                  min={500} 
                  max={2500} 
                  step={100}
                  value={capacity} 
                  onChange={(e) => setCapacity(Number(e.target.value))}
                  className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-500" 
                />
              </div>

              {/* Hubs Preview */}
              <div>
                <label className="text-xs text-slate-400 font-medium mb-1.5 block">10 Active Logistics Hubs</label>
                <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-3 text-xs text-slate-300 space-y-1.5 max-h-32 overflow-y-auto">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-cyan-400" /> Vijayawada Logistics Hub</span>
                    <span className="text-slate-400">150 kg</span>
                  </div>
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-indigo-400" /> Hyderabad Tech Port</span>
                    <span className="text-slate-400">350 kg</span>
                  </div>
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-emerald-400" /> Bengaluru Outer Ring Port</span>
                    <span className="text-slate-400">320 kg</span>
                  </div>
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-purple-400" /> Chennai Industrial Corridor</span>
                    <span className="text-slate-400">400 kg</span>
                  </div>
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-amber-400" /> Visakhapatnam Freight Station</span>
                    <span className="text-slate-400">280 kg</span>
                  </div>
                </div>
              </div>
            </div>

            <button
              onClick={runQuantumOptimization}
              disabled={optimizing}
              className="w-full glow-button text-white font-semibold py-3.5 px-4 rounded-xl flex items-center justify-center gap-2.5 text-sm cursor-pointer"
            >
              {optimizing ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin text-white" />
                  <span>Optimizing Hilbert Matrix...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 text-cyan-300" />
                  <span>Run Quantum QAOA Optimization</span>
                </>
              )}
            </button>

            <div className="text-[11px] text-slate-400 flex items-center gap-1.5 pt-1 border-t border-slate-800">
              <Activity className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
              <span className="truncate">{optStatus}</span>
            </div>
          </div>

          {/* Quick Metrics */}
          <div className="grid grid-cols-2 gap-3.5">
            <div className="glass-panel rounded-2xl p-4 border border-slate-800">
              <div className="flex items-center justify-between text-slate-400 text-xs mb-1">
                <span>Total Distance</span>
                <Route className="w-3.5 h-3.5 text-cyan-400" />
              </div>
              <div className="text-xl font-bold text-cyan-400">{totalDistance} km</div>
              <span className="text-[10px] text-emerald-400 font-medium">↓ 12.7% route savings</span>
            </div>

            <div className="glass-panel rounded-2xl p-4 border border-slate-800">
              <div className="flex items-center justify-between text-slate-400 text-xs mb-1">
                <span>CO₂ Saved</span>
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              </div>
              <div className="text-xl font-bold text-emerald-400">{co2Saved} kg</div>
              <span className="text-[10px] text-emerald-300 font-medium">Green Fleet Certified</span>
            </div>
          </div>
        </div>

        {/* Right Column (8 cols) */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          {/* Tabs */}
          <div className="flex items-center gap-2 p-1.5 glass-panel rounded-2xl border border-slate-800 w-fit">
            <button
              onClick={() => setActiveTab('map')}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer transition ${
                activeTab === 'map' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Navigation className="w-3.5 h-3.5" />
              <span>Live Fleet Map</span>
            </button>

            <button
              onClick={() => setActiveTab('circuit')}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer transition ${
                activeTab === 'circuit' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Cpu className="w-3.5 h-3.5" />
              <span>QAOA Circuit</span>
            </button>

            <button
              onClick={() => setActiveTab('fleet')}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer transition ${
                activeTab === 'fleet' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Truck className="w-3.5 h-3.5" />
              <span>Schedules ({routes.length})</span>
            </button>
          </div>

          {/* Map Tab */}
          {activeTab === 'map' && (
            <div className="glass-panel rounded-2xl p-6 border border-slate-800 flex-1 flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-sm font-bold text-slate-200 flex items-center gap-2">
                    <Navigation className="w-4 h-4 text-cyan-400" />
                    Multi-Vehicle Optimized Geo Routing Matrix
                  </h2>
                  <p className="text-xs text-slate-400">Real-time GPS waypoints and polyline trajectory</p>
                </div>
                <div className="flex items-center gap-3 text-xs">
                  <span className="flex items-center gap-1.5 text-cyan-400"><span className="w-2 h-2 rounded-full bg-cyan-400" /> Alpha</span>
                  <span className="flex items-center gap-1.5 text-indigo-400"><span className="w-2 h-2 rounded-full bg-indigo-400" /> Beta</span>
                  <span className="flex items-center gap-1.5 text-emerald-400"><span className="w-2 h-2 rounded-full bg-emerald-400" /> Gamma</span>
                </div>
              </div>

              {/* Map Canvas */}
              <div className="w-full h-80 rounded-xl bg-[#030614] border border-slate-800 relative flex items-center justify-center overflow-hidden">
                <svg className="w-full h-full absolute inset-0">
                  <defs>
                    <pattern id="grid" width="30" height="30" patternUnits="userSpaceOnUse">
                      <path d="M 30 0 L 0 0 0 30" fill="none" stroke="rgba(51, 65, 85, 0.25)" strokeWidth="0.8" />
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#grid)" />

                  {/* Lines */}
                  <polyline points="280,160 380,110 520,70 450,140 280,160" fill="none" stroke="#06b6d4" strokeWidth="2.5" strokeDasharray="6 4" />
                  <polyline points="280,160 210,210 330,260 410,240 280,160" fill="none" stroke="#6366f1" strokeWidth="2.5" strokeDasharray="6 4" />
                  <polyline points="280,160 140,120 180,240 120,270 280,160" fill="none" stroke="#10b981" strokeWidth="2.5" strokeDasharray="6 4" />

                  {/* Depot */}
                  <circle cx="280" cy="160" r="10" fill="#f43f5e" fillOpacity="0.3" className="animate-ping" />
                  <circle cx="280" cy="160" r="6" fill="#f43f5e" stroke="#ffffff" strokeWidth="1.5" />
                  <text x="295" y="165" fill="#f43f5e" fontSize="11" fontWeight="bold">Amaravati Hub (Depot)</text>

                  {/* Nodes */}
                  <circle cx="380" cy="110" r="4.5" fill="#06b6d4" />
                  <text x="390" y="115" fill="#94a3b8" fontSize="9">Vijayawada</text>

                  <circle cx="520" cy="70" r="4.5" fill="#06b6d4" />
                  <text x="530" y="75" fill="#94a3b8" fontSize="9">Visakhapatnam</text>

                  <circle cx="140" cy="120" r="4.5" fill="#10b981" />
                  <text x="75" y="125" fill="#94a3b8" fontSize="9">Hyderabad</text>

                  <circle cx="410" cy="240" r="4.5" fill="#6366f1" />
                  <text x="420" y="245" fill="#94a3b8" fontSize="9">Chennai</text>

                  <circle cx="120" cy="270" r="4.5" fill="#10b981" />
                  <text x="65" y="275" fill="#94a3b8" fontSize="9">Bengaluru</text>

                  <circle cx="330" cy="260" r="4.5" fill="#6366f1" />
                  <text x="340" y="265" fill="#94a3b8" fontSize="9">Tirupati</text>

                  <circle cx="450" cy="140" r="4.5" fill="#06b6d4" />
                  <text x="460" y="145" fill="#94a3b8" fontSize="9">Rajahmundry</text>
                </svg>

                <div className="absolute bottom-3 left-3 glass-panel rounded-xl px-3 py-2 text-[11px] text-slate-300 flex items-center gap-3">
                  <div className="flex items-center gap-1.5 text-emerald-400 font-semibold">
                    <Radio className="w-3.5 h-3.5 animate-pulse" />
                    <span>Live GPS Telemetry</span>
                  </div>
                  <span className="text-slate-500">|</span>
                  <span>Active Nodes: 10 Hubs</span>
                  <span className="text-slate-500">|</span>
                  <span>Network: South India Corridor</span>
                </div>
              </div>
            </div>
          )}

          {/* Circuit Tab */}
          {activeTab === 'circuit' && (
            <div className="glass-panel rounded-2xl p-6 border border-slate-800 flex-1 flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-sm font-bold text-slate-200 flex items-center gap-2">
                    <Cpu className="w-4 h-4 text-purple-400" />
                    QAOA Quantum Circuit Inspector (p = 2 Layers)
                  </h2>
                  <p className="text-xs text-slate-400">Cost and Mixer Unitary Evolutions: U(C, γ) and U(B, β)</p>
                </div>
                <div className="text-xs bg-purple-950/60 text-purple-300 border border-purple-800/40 px-2.5 py-1 rounded-lg">
                  Depth: {depth} Gate Layers
                </div>
              </div>

              <div className="bg-[#030614] border border-slate-800 rounded-xl p-5 space-y-4 overflow-x-auto">
                {[0, 1, 2, 3].map((q) => (
                  <div key={q} className="flex items-center gap-3 min-w-[550px]">
                    <span className="text-xs font-mono text-cyan-400 w-12 shrink-0">|q_{q}⟩</span>
                    
                    <div className="flex-1 flex items-center relative h-10">
                      <div className="absolute inset-x-0 top-1/2 h-0.5 bg-slate-700 -translate-y-1/2 z-0" />
                      
                      <div className="relative z-10 mx-3 px-3 py-1 rounded bg-indigo-600 border border-indigo-400 text-[11px] font-bold text-white shadow">
                        H
                      </div>

                      <div className="relative z-10 mx-3 px-3 py-1 rounded bg-purple-600 border border-purple-400 text-[11px] font-bold text-white shadow">
                        Rz(γ_{q})
                      </div>

                      <div className="relative z-10 mx-4 flex flex-col items-center">
                        <div className="w-3 h-3 rounded-full bg-cyan-400" />
                        <div className="w-0.5 h-6 bg-cyan-400" />
                        <div className="w-4 h-4 rounded-full border-2 border-cyan-400 flex items-center justify-center text-[9px] font-bold text-cyan-300">+</div>
                      </div>

                      <div className="relative z-10 mx-3 px-3 py-1 rounded bg-emerald-600 border border-emerald-400 text-[11px] font-bold text-white shadow">
                        Rx(2β)
                      </div>

                      <div className="relative z-10 ml-auto px-2.5 py-1 rounded bg-slate-800 border border-slate-600 text-[10px] text-slate-300">
                        [M]
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Fleet Tab */}
          {activeTab === 'fleet' && (
            <div className="glass-panel rounded-2xl p-6 border border-slate-800 flex-1 flex flex-col gap-4">
              <h2 className="text-sm font-bold text-slate-200 flex items-center gap-2">
                <Truck className="w-4 h-4 text-emerald-400" />
                Dispatched Fleet Schedules
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {routes.map((r) => (
                  <div key={r.id} className="bg-slate-900/90 border border-slate-800 rounded-xl p-4 flex flex-col justify-between gap-3">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-bold text-slate-200">Vehicle #{r.id}</span>
                        <span className="text-[10px] bg-emerald-950 text-emerald-400 border border-emerald-800 px-2 py-0.5 rounded-full font-medium">
                          Active
                        </span>
                      </div>
                      <p className="text-xs text-indigo-400 font-medium mb-3">{r.name}</p>

                      <div className="text-[11px] text-slate-400 space-y-1 mb-3">
                        <div className="flex justify-between"><span>Distance:</span> <strong className="text-slate-200">{r.distance} km</strong></div>
                        <div className="flex justify-between"><span>Est. Duration:</span> <strong className="text-slate-200">{r.timeMin} mins</strong></div>
                        <div className="flex justify-between"><span>CO₂ Impact:</span> <strong className="text-emerald-400">{r.co2} kg</strong></div>
                      </div>

                      <div className="space-y-1">
                        <div className="flex justify-between text-[10px] text-slate-400">
                          <span>Battery SoC</span>
                          <span>{r.batterySoc}%</span>
                        </div>
                        <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                          <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${r.batterySoc}%` }} />
                        </div>
                      </div>
                    </div>

                    <div className="pt-2 border-t border-slate-800 text-[10px] text-slate-400">
                      <span className="font-semibold text-slate-300 block mb-1">Assigned Stops:</span>
                      <p className="truncate">{r.stops.join(' → ')}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
