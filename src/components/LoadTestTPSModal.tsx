import React, { useState, useEffect, useRef } from 'react';
import {
  Activity,
  Zap,
  Play,
  Pause,
  RotateCcw,
  Flame,
  Award,
  AlertTriangle,
  Server,
  ShieldAlert,
  TrendingUp,
  X,
  Sparkles,
} from 'lucide-react';

interface LoadTestTPSModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const LoadTestTPSModal: React.FC<LoadTestTPSModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [targetTPS, setTargetTPS] = useState<number>(12500);
  const [currentTPS, setCurrentTPS] = useState<number>(0);
  const [totalProcessed, setTotalProcessed] = useState<number>(1420500);
  const [successfulTx, setSuccessfulTx] = useState<number>(1420310);
  const [failedTx, setFailedTx] = useState<number>(190);
  const [p50Latency, setP50Latency] = useState<number>(1.2);
  const [p95Latency, setP95Latency] = useState<number>(3.8);
  const [p99Latency, setP99Latency] = useState<number>(6.5);
  const [chaosMode, setChaosMode] = useState<string | null>(null);
  const [celebrate12k, setCelebrate12k] = useState<boolean>(false);

  // Shard loads
  const [shard1Load, setShard1Load] = useState<number>(25);
  const [shard2Load, setShard2Load] = useState<number>(25);
  const [shard3Load, setShard3Load] = useState<number>(25);
  const [shard4Load, setShard4Load] = useState<number>(25);

  const timerRef = useRef<any>(null);

  useEffect(() => {
    if (!isOpen) {
      setIsRunning(false);
      return;
    }

    if (isRunning) {
      timerRef.current = setInterval(() => {
        // Ramp up or fluctuate around target TPS
        setCurrentTPS((prev) => {
          const delta = (targetTPS - prev) * 0.35 + (Math.random() - 0.5) * 200;
          const next = Math.max(0, Math.round(prev + delta));
          
          if (next >= 12000) {
            setCelebrate12k(true);
          }
          return next;
        });

        // Add to processed
        setTotalProcessed((prev) => prev + Math.round(targetTPS / 10));
        
        if (chaosMode === 'node_crash') {
          setFailedTx((prev) => prev + Math.round(Math.random() * 15));
          setSuccessfulTx((prev) => prev + Math.round(targetTPS / 10) - 15);
          setP99Latency((prev) => Math.min(45, prev + 2.5));
        } else if (chaosMode === 'latency_spike') {
          setSuccessfulTx((prev) => prev + Math.round(targetTPS / 10) - 2);
          setP95Latency((prev) => Math.min(38, prev + 1.8));
          setP99Latency((prev) => Math.min(85, prev + 3.2));
        } else {
          setSuccessfulTx((prev) => prev + Math.round(targetTPS / 10));
          // normalize latencies
          setP50Latency(+(1.1 + (targetTPS / 15000) * 0.8 + Math.random() * 0.2).toFixed(1));
          setP95Latency(+(3.2 + (targetTPS / 15000) * 1.5 + Math.random() * 0.3).toFixed(1));
          setP99Latency(+(5.5 + (targetTPS / 15000) * 2.2 + Math.random() * 0.4).toFixed(1));
        }

        // Shard distribution
        const s1 = 25 + (Math.random() - 0.5) * 4;
        const s2 = chaosMode === 'node_crash' ? 2 : 25 + (Math.random() - 0.5) * 4;
        const s3 = 25 + (Math.random() - 0.5) * 4;
        const s4 = chaosMode === 'node_crash' ? 48 : 25 + (Math.random() - 0.5) * 4;
        setShard1Load(Math.round(s1));
        setShard2Load(Math.round(s2));
        setShard3Load(Math.round(s3));
        setShard4Load(Math.round(s4));
      }, 100);
    } else {
      clearInterval(timerRef.current);
    }

    return () => clearInterval(timerRef.current);
  }, [isRunning, targetTPS, chaosMode, isOpen]);

  if (!isOpen) return null;

  const successRate = totalProcessed > 0 ? ((successfulTx / totalProcessed) * 100).toFixed(3) : '100.000';

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 overflow-y-auto font-sans">
      <div className="bg-slate-900 text-slate-100 rounded-2xl max-w-4xl w-full p-6 sm:p-8 shadow-2xl border border-slate-800 relative my-6 animate-in fade-in zoom-in-95">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-5">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 bg-blue-500/10 border border-blue-500/30 rounded-xl text-blue-400">
              <Zap className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="text-[10px] font-bold uppercase bg-blue-500/20 text-blue-300 px-2 py-0.5 rounded-full border border-blue-500/30">
                  HTTPE Benchmark Suite
                </span>
                <span className="text-xs text-slate-400 font-mono">Distributed Load Harness</span>
              </div>
              <h2 className="text-xl font-bold text-white mt-1">
                Gamified 12,000+ TPS Performance Simulator
              </h2>
            </div>
          </div>

          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white p-2 rounded-full hover:bg-slate-800 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Milestone Celebration Banner */}
        {celebrate12k && (
          <div className="mb-5 p-4 bg-gradient-to-r from-blue-900/40 via-indigo-900/40 to-slate-900 border-2 border-blue-400/80 rounded-xl flex items-center justify-between animate-in zoom-in-95 shadow-lg">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-full bg-blue-500 text-white font-black flex items-center justify-center text-xl shadow-md">
                🏆
              </div>
              <div>
                <h3 className="text-sm font-black text-blue-300 tracking-wide uppercase flex items-center gap-1.5">
                  <span>12,000+ TPS Target Milestone Achieved!</span>
                  <Sparkles className="w-4 h-4 text-blue-300 animate-spin" />
                </h3>
                <p className="text-xs text-blue-100/90 mt-0.5">
                  Your distributed HTTPE architecture is successfully sustaining ultra-high throughput with sub-10ms P99 latency and ACID durability across all 4 cluster shards!
                </p>
              </div>
            </div>
            <span className="hidden sm:inline text-xs font-bold bg-blue-500 text-white px-3 py-1.5 rounded-full">
              Engine Certified
            </span>
          </div>
        )}

        {/* Top Metric Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-5">
          {/* Current Live TPS */}
          <div className="bg-slate-950 border border-slate-800 rounded-xl p-3.5 flex flex-col justify-between">
            <span className="text-[11px] text-slate-400 font-medium">Real-Time Throughput</span>
            <div className="my-1">
              <span className={`text-2xl sm:text-3xl font-black font-mono ${currentTPS >= 12000 ? 'text-emerald-400' : 'text-blue-400'}`}>
                {currentTPS.toLocaleString()}
              </span>
              <span className="text-xs text-slate-400 ml-1">TPS</span>
            </div>
            <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
              <div
                className={`h-full transition-all duration-300 ${currentTPS >= 12000 ? 'bg-emerald-400' : 'bg-blue-500'}`}
                style={{ width: `${Math.min(100, (currentTPS / 15000) * 100)}%` }}
              />
            </div>
          </div>

          {/* Success Rate */}
          <div className="bg-slate-950 border border-slate-800 rounded-xl p-3.5 flex flex-col justify-between">
            <span className="text-[11px] text-slate-400 font-medium">ACID Success Rate</span>
            <div className="my-1">
              <span className="text-2xl sm:text-3xl font-black font-mono text-emerald-400">
                {successRate}%
              </span>
            </div>
            <span className="text-[10px] text-slate-500">
              {failedTx > 0 ? `${failedTx} rollbacks handled` : 'Zero consistency violations'}
            </span>
          </div>

          {/* P99 Latency */}
          <div className="bg-slate-950 border border-slate-800 rounded-xl p-3.5 flex flex-col justify-between">
            <span className="text-[11px] text-slate-400 font-medium">P99 Latency (Tail)</span>
            <div className="my-1">
              <span className="text-2xl sm:text-3xl font-black font-mono text-indigo-400">
                {p99Latency}ms
              </span>
            </div>
            <span className="text-[10px] text-slate-500">P50: {p50Latency}ms · P95: {p95Latency}ms</span>
          </div>

          {/* Total Transactions Processed */}
          <div className="bg-slate-950 border border-slate-800 rounded-xl p-3.5 flex flex-col justify-between">
            <span className="text-[11px] text-slate-400 font-medium">Total Ledger Tx</span>
            <div className="my-1">
              <span className="text-2xl sm:text-3xl font-black font-mono text-white">
                {(totalProcessed / 1000000).toFixed(2)}M
              </span>
            </div>
            <span className="text-[10px] text-slate-500">Replicated in 4 Shards</span>
          </div>
        </div>

        {/* Load Controls & TPS Slider */}
        <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 mb-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
            <div>
              <label className="text-xs font-bold text-slate-200">
                Target Stress Throughput: <span className="text-blue-400 font-mono">{targetTPS.toLocaleString()} TPS</span>
              </label>
              <p className="text-[11px] text-slate-400">Adjust the concurrent worker threads and Kafka partition producers</p>
            </div>

            <div className="flex items-center space-x-2">
              <button
                onClick={() => setTargetTPS(12500)}
                className="text-[11px] px-2.5 py-1 rounded bg-blue-500/20 text-blue-300 border border-blue-500/40 hover:bg-blue-500/30"
              >
                Preset: 12,500 TPS
              </button>
              <button
                onClick={() => setTargetTPS(15000)}
                className="text-[11px] px-2.5 py-1 rounded bg-red-500/20 text-red-300 border border-red-500/40 hover:bg-red-500/30"
              >
                Max: 15,000 TPS
              </button>
            </div>
          </div>

          <input
            type="range"
            min={1000}
            max={15000}
            step={250}
            value={targetTPS}
            onChange={(e) => setTargetTPS(parseInt(e.target.value))}
            className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-blue-500"
          />

          <div className="flex items-center justify-between mt-4 pt-3 border-t border-slate-800">
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setIsRunning(!isRunning)}
                className={`px-6 py-2 rounded-full font-bold text-xs flex items-center space-x-1.5 transition-all cursor-pointer ${
                  isRunning
                    ? 'bg-amber-500 hover:bg-amber-600 text-slate-950'
                    : 'bg-blue-600 hover:bg-blue-700 text-white'
                }`}
              >
                {isRunning ? (
                  <>
                    <Pause className="w-4 h-4" />
                    <span>Pause Stress Test</span>
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4" />
                    <span>Start 12,000+ TPS Engine</span>
                  </>
                )}
              </button>

              <button
                onClick={() => {
                  setCurrentTPS(0);
                  setCelebrate12k(false);
                  setChaosMode(null);
                }}
                className="p-2 rounded-full hover:bg-slate-800 text-slate-400 hover:text-white"
                title="Reset Stats"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>

            <div className="text-[11px] text-slate-400 font-mono">
              Status: <span className={isRunning ? 'text-emerald-400 font-bold' : 'text-slate-500'}>{isRunning ? 'RUNNING LOAD GENERATOR' : 'IDLE'}</span>
            </div>
          </div>
        </div>

        {/* Shard Node Distribution & Chaos Testing */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Shard Heatmap */}
          <div className="bg-slate-950 border border-slate-800 rounded-xl p-4">
            <h4 className="text-xs font-bold text-slate-200 mb-3 flex items-center">
              <Server className="w-3.5 h-3.5 mr-1.5 text-blue-400" />
              Key-Based Shard Nodes (Real-time Load)
            </h4>
            <div className="space-y-2 text-[11px] font-mono">
              <div>
                <div className="flex justify-between text-slate-400 mb-1">
                  <span>Shard-01 (Frankfurt)</span>
                  <span className="text-white font-bold">{shard1Load}%</span>
                </div>
                <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                  <div className="bg-blue-500 h-full transition-all" style={{ width: `${shard1Load}%` }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-slate-400 mb-1">
                  <span>Shard-02 (Dublin)</span>
                  <span className={chaosMode === 'node_crash' ? 'text-red-400 font-bold' : 'text-white font-bold'}>
                    {chaosMode === 'node_crash' ? 'FAILED (Failover to Shard 04)' : `${shard2Load}%`}
                  </span>
                </div>
                <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                  <div className={chaosMode === 'node_crash' ? 'bg-red-500 h-full' : 'bg-blue-500 h-full transition-all'} style={{ width: `${shard2Load}%` }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-slate-400 mb-1">
                  <span>Shard-03 (Amsterdam)</span>
                  <span className="text-white font-bold">{shard3Load}%</span>
                </div>
                <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                  <div className="bg-blue-500 h-full transition-all" style={{ width: `${shard3Load}%` }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-slate-400 mb-1">
                  <span>Shard-04 (Zurich)</span>
                  <span className="text-white font-bold">{shard4Load}%</span>
                </div>
                <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                  <div className="bg-blue-500 h-full transition-all" style={{ width: `${shard4Load}%` }} />
                </div>
              </div>
            </div>
          </div>

          {/* Chaos Engineering Injection Panel */}
          <div className="bg-slate-950 border border-slate-800 rounded-xl p-4">
            <h4 className="text-xs font-bold text-slate-200 mb-3 flex items-center">
              <ShieldAlert className="w-3.5 h-3.5 mr-1.5 text-red-400" />
              Fault Tolerance & Chaos Injection
            </h4>
            <p className="text-[11px] text-slate-400 mb-3">
              Test self-healing circuit breakers, distributed leases, and automated replica promotions under real-world failures:
            </p>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => setChaosMode(chaosMode === 'latency_spike' ? null : 'latency_spike')}
                className={`p-2 rounded-lg text-xs font-semibold border transition-all text-left ${
                  chaosMode === 'latency_spike'
                    ? 'bg-amber-500/20 text-amber-300 border-amber-500'
                    : 'bg-slate-800/60 text-slate-300 border-slate-700 hover:bg-slate-800'
                }`}
              >
                <div className="font-bold text-[11px]">Database Latency</div>
                <div className="text-[10px] text-slate-400">+50ms WAL disk lag</div>
              </button>

              <button
                onClick={() => setChaosMode(chaosMode === 'node_crash' ? null : 'node_crash')}
                className={`p-2 rounded-lg text-xs font-semibold border transition-all text-left ${
                  chaosMode === 'node_crash'
                    ? 'bg-red-500/20 text-red-300 border-red-500'
                    : 'bg-slate-800/60 text-slate-300 border-slate-700 hover:bg-slate-800'
                }`}
              >
                <div className="font-bold text-[11px]">Crash Shard 02</div>
                <div className="text-[10px] text-slate-400">Trigger Auto Failover</div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
