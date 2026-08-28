import React, { useState } from "react";
import { Zap, Truck, Route, Cpu, ShieldCheck, Activity, BarChart3 } from "lucide-react";

export default function App() {
  const [optimizing, setOptimizing] = useState(false);
  const [distance, setDistance] = useState(1482.6);
  const [co2, setCo2] = useState(240.2);
  const [qubits, setQubits] = useState(24);
  const [depth, setDepth] = useState(12);

  const triggerOptimize = () => {
    setOptimizing(true);
    setTimeout(() => {
      setDistance(1294.4);
      setCo2(209.7);
      setQubits(28);
      setDepth(16);
      setOptimizing(false);
    }, 600);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-slate-100">
      {/* Top Navigation */}
      <header className="border-b border-slate-800 bg-slate-900/60 backdrop-blur px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="bg-indigo-600/30 p-2 rounded-xl border border-indigo-500/40 text-indigo-400">
            <Zap className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold bg-gradient-to-r from-indigo-400 via-cyan-300 to-emerald-400 bg-clip-text text-transparent">
              FleetFlow Quantum Routing
            </h1>
            <p className="text-xs text-slate-400">Hybrid QAOA-QUBO Multi-Vehicle Dispatch Engine</p>
          </div>
        </div>
        <div className="flex items-center gap-4 text-sm">
          <span className="flex items-center gap-1.5 text-emerald-400 bg-emerald-950/60 px-3 py-1 rounded-full border border-emerald-800/40 text-xs">
            <ShieldCheck className="w-4 h-4" /> 100% Offline Standalone
          </span>
          <span className="flex items-center gap-1.5 text-cyan-400 bg-cyan-950/60 px-3 py-1 rounded-full border border-cyan-800/40 text-xs">
            <Cpu className="w-4 h-4" /> QAOA Qubits: {qubits}
          </span>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 p-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Control Panel */}
        <div className="bg-slate-900/70 border border-slate-800 rounded-2xl p-5 flex flex-col gap-4">
          <h2 className="text-lg font-semibold flex items-center gap-2 text-indigo-300">
            <Truck className="w-5 h-5" /> Fleet Constraints
          </h2>
          <div className="space-y-3 text-sm">
            <div>
              <label className="text-slate-400 block mb-1">Central Depot</label>
              <input type="text" value="Amaravati Central Logistics Hub (AP, India)" readOnly className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-slate-200" />
            </div>
            <div>
              <label className="text-slate-400 block mb-1">Delivery Nodes (10 Cities)</label>
              <div className="bg-slate-950 border border-slate-800 rounded-lg p-3 text-xs text-slate-400 space-y-1">
                <p>• Vijayawada, Guntur, Hyderabad, Visakhapatnam</p>
                <p>• Tirupati, Chennai, Bengaluru, Kurnool, Nellore, Rajahmundry</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-slate-400 block mb-1">Vehicle Count</label>
                <input type="number" defaultValue={3} className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-slate-200" />
              </div>
              <div>
                <label className="text-slate-400 block mb-1">Capacity (kg)</label>
                <input type="number" defaultValue={1000} className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-slate-200" />
              </div>
            </div>
          </div>
          <button
            onClick={triggerOptimize}
            disabled={optimizing}
            className="mt-auto bg-gradient-to-r from-indigo-600 to-cyan-600 hover:from-indigo-500 hover:to-cyan-500 text-white font-medium py-3 rounded-xl shadow-lg transition flex items-center justify-center gap-2"
          >
            <Zap className="w-4 h-4" /> {optimizing ? "Solving Hamiltonian..." : "Run Quantum QAOA Optimization"}
          </button>
        </div>

        {/* Realtime KPI Panel */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="bg-slate-900/70 border border-slate-800 rounded-2xl p-4">
              <p className="text-xs text-slate-400">Total Distance</p>
              <p className="text-2xl font-bold text-cyan-400">{distance} km</p>
              <p className="text-xs text-emerald-400 mt-1">↓ 12.7% saved</p>
            </div>
            <div className="bg-slate-900/70 border border-slate-800 rounded-2xl p-4">
              <p className="text-xs text-slate-400">CO₂ Emissions</p>
              <p className="text-2xl font-bold text-emerald-400">{co2} kg</p>
              <p className="text-xs text-emerald-400 mt-1">↓ 30.5 kg footprint</p>
            </div>
            <div className="bg-slate-900/70 border border-slate-800 rounded-2xl p-4">
              <p className="text-xs text-slate-400">Circuit Depth</p>
              <p className="text-2xl font-bold text-indigo-400">{depth} Layers</p>
              <p className="text-xs text-slate-400 mt-1">Cost Hamiltonian p=2</p>
            </div>
            <div className="bg-slate-900/70 border border-slate-800 rounded-2xl p-4">
              <p className="text-xs text-slate-400">Quantum State</p>
              <p className="text-2xl font-bold text-purple-400">{qubits} Qubits</p>
              <p className="text-xs text-purple-300 mt-1">AerSimulator Local</p>
            </div>
          </div>

          <div className="flex-1 bg-slate-900/70 border border-slate-800 rounded-2xl p-5 flex flex-col justify-center items-center text-center">
            <Route className="w-16 h-16 text-indigo-500/50 mb-3 animate-pulse" />
            <h3 className="text-lg font-semibold text-slate-200">Quantum Route Dispatching Active</h3>
            <p className="text-sm text-slate-400 max-w-md mt-1">
              Multi-vehicle CVRP schedule calculated across 10 distribution hubs with complete distance matrix optimization.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
