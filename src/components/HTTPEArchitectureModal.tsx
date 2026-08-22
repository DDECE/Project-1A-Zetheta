import React, { useState } from 'react';
import { INITIAL_SHARD_BLOCKS, computeShardId } from '../services/httpeEngine';
import {
  Server,
  Database,
  Cpu,
  Layers,
  Zap,
  ShieldCheck,
  CheckCircle,
  FileCode,
  Activity,
  GitFork,
  Radio,
  BookOpen,
  X,
  ExternalLink,
} from 'lucide-react';

interface HTTPEArchitectureModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const HTTPEArchitectureModal: React.FC<HTTPEArchitectureModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [activeTab, setActiveTab] = useState<'architecture' | 'sharding' | 'kafka' | 'acid_saga' | 'django_backend' | 'zetheta_docs'>('architecture');
  const [testShardKey, setTestShardKey] = useState<string>('derindaja5@gmail.com');

  if (!isOpen) return null;

  const computed = computeShardId(testShardKey);

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 overflow-y-auto font-sans">
      <div className="bg-white rounded-2xl max-w-5xl w-full p-6 sm:p-8 shadow-2xl border border-slate-200 relative my-6 max-h-[92vh] flex flex-col">
        
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-slate-200 pb-4 mb-4 flex-shrink-0">
          <div>
            <div className="flex items-center space-x-2">
              <span className="bg-blue-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                System Specification
              </span>
              <span className="text-xs text-slate-500 font-mono">Distributed HTTPE Engine (Django Backend)</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mt-1">
              HTTPE Architecture & Django Sharding Engine
            </h2>
          </div>

          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-700 p-2 rounded-full hover:bg-slate-100 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex space-x-1 border-b border-slate-200 pb-2 mb-4 overflow-x-auto text-xs font-semibold flex-shrink-0">
          {[
            { id: 'architecture', label: '1. Service & API Layer' },
            { id: 'sharding', label: '2. Key & Row Sharding' },
            { id: 'kafka', label: '3. Kafka & Caching' },
            { id: 'acid_saga', label: '4. ACID & P2P Settlement' },
            { id: 'django_backend', label: '5. Django Core Backend' },
            { id: 'zetheta_docs', label: '6. Zetheta Submission Docs' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-3.5 py-2 rounded-lg whitespace-nowrap transition-colors cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-blue-600 text-white shadow-xs font-bold'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content Body */}
        <div className="flex-1 overflow-y-auto pr-1 text-xs text-slate-700 space-y-6">
          
          {/* TAB 1: SERVICE & API LAYER */}
          {activeTab === 'architecture' && (
            <div className="space-y-5">
              <div className="p-4 bg-blue-50/80 border border-blue-200 rounded-xl">
                <h3 className="font-bold text-sm text-blue-950 mb-1 flex items-center">
                  <Server className="w-4 h-4 mr-1.5 text-blue-600" />
                  Distributed HTTPE Microservice Layer (ashutoshkumars1ngh.medium.com Pattern)
                </h3>
                <p className="text-blue-900 leading-relaxed">
                  Decoupled architecture following the Database-per-Service pattern. Critical transaction data is maintained in PostgreSQL with WAL logging, session/logs in MongoDB/Cassandra, and hot balances in Redis.
                </p>
              </div>

              {/* Grid of Microservices */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
                <div className="border border-slate-200 rounded-xl p-4 bg-white shadow-xs">
                  <div className="flex items-center space-x-2 text-blue-700 font-bold mb-2">
                    <ShieldCheck className="w-4 h-4" />
                    <span>User Service</span>
                  </div>
                  <p className="text-slate-600 mb-2 leading-relaxed">
                    Handles user authentication, profiles, Level 2 KYC verification, and publishes Kafka events to <code className="bg-slate-100 px-1 py-0.5 rounded text-[11px] font-mono">user-events</code>.
                  </p>
                  <div className="text-[10px] text-slate-500 font-mono bg-slate-50 p-2 rounded border border-slate-100">
                    DB: PostgreSQL (Auth) + Redis (Session)
                  </div>
                </div>

                <div className="border border-slate-200 rounded-xl p-4 bg-white shadow-xs">
                  <div className="flex items-center space-x-2 text-indigo-700 font-bold mb-2">
                    <Cpu className="w-4 h-4" />
                    <span>Account Service</span>
                  </div>
                  <p className="text-slate-600 mb-2 leading-relaxed">
                    Orchestrates payment flows, interacts with external acquirers/banks, and enforces strict atomicity across distributed ledgers.
                  </p>
                  <div className="text-[10px] text-slate-500 font-mono bg-slate-50 p-2 rounded border border-slate-100">
                    DB: PostgreSQL (Ledger) + 2PC Coordinator
                  </div>
                </div>

                <div className="border border-slate-200 rounded-xl p-4 bg-white shadow-xs">
                  <div className="flex items-center space-x-2 text-emerald-700 font-bold mb-2">
                    <Database className="w-4 h-4" />
                    <span>Transaction Service</span>
                  </div>
                  <p className="text-slate-600 mb-2 leading-relaxed">
                    Records all transaction data with ACID compliance, idempotency deduplication cache, and write-ahead logs.
                  </p>
                  <div className="text-[10px] text-slate-500 font-mono bg-slate-50 p-2 rounded border border-slate-100">
                    DB: Sharded PostgreSQL + Redis Deduplication
                  </div>
                </div>

                <div className="border border-slate-200 rounded-xl p-4 bg-white shadow-xs">
                  <div className="flex items-center space-x-2 text-amber-700 font-bold mb-2">
                    <Activity className="w-4 h-4" />
                    <span>Fraud Detection Service</span>
                  </div>
                  <p className="text-slate-600 mb-2 leading-relaxed">
                    Real-time ML scoring engine evaluating velocity anomalies, geolocation shifts, and transaction risks under 2ms latency.
                  </p>
                  <div className="text-[10px] text-slate-500 font-mono bg-slate-50 p-2 rounded border border-slate-100">
                    Model: LightGBM / XGBoost + Cassandra (Logs)
                  </div>
                </div>

                <div className="border border-slate-200 rounded-xl p-4 bg-white shadow-xs">
                  <div className="flex items-center space-x-2 text-purple-700 font-bold mb-2">
                    <Radio className="w-4 h-4" />
                    <span>Notification Service</span>
                  </div>
                  <p className="text-slate-600 mb-2 leading-relaxed">
                    Asynchronously sends real-time confirmation messages via Email, SMS, and push webhooks upon settlement completion.
                  </p>
                  <div className="text-[10px] text-slate-500 font-mono bg-slate-50 p-2 rounded border border-slate-100">
                    Queue: Kafka Consumer ('notifications')
                  </div>
                </div>

                <div className="border border-slate-200 rounded-xl p-4 bg-white shadow-xs">
                  <div className="flex items-center space-x-2 text-red-700 font-bold mb-2">
                    <Zap className="w-4 h-4" />
                    <span>API Gateway & Rate Limiter</span>
                  </div>
                  <p className="text-slate-600 mb-2 leading-relaxed">
                    Ingress router with token bucket rate limiting, SSL termination, and consistent hash routing to targeted database shards.
                  </p>
                  <div className="text-[10px] text-slate-500 font-mono bg-slate-50 p-2 rounded border border-slate-100">
                    Proxy: Envoy / NGINX + Redis Token Bucket
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: KEY & ROW SHARDING */}
          {activeTab === 'sharding' && (
            <div className="space-y-5">
              <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-xl">
                <h3 className="font-bold text-sm text-emerald-950 mb-1 flex items-center">
                  <GitFork className="w-4 h-4 mr-1.5 text-emerald-700" />
                  Key-Based Sharding + Dedicated Server Row Sharding
                </h3>
                <p className="text-emerald-900 leading-relaxed">
                  Data is mapped via a consistent hash ring <code className="font-mono bg-white/80 px-1 py-0.5 rounded">SHA-256(Key) % N</code> to a dedicated server node. Once inside the server, data blocks are organized using Row Sharding where each block contains the 7 canonical properties: username, phone number, balance, transactional history, logs data, session data, and event data.
                </p>
              </div>

              {/* Shard Hash Ring Calculator */}
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
                <h4 className="font-bold text-xs text-slate-900 mb-2">Interactive Shard Key Lookup</h4>
                <div className="flex items-center space-x-2">
                  <input
                    type="text"
                    value={testShardKey}
                    onChange={(e) => setTestShardKey(e.target.value)}
                    className="flex-1 bg-white border border-slate-300 rounded-lg px-3 py-2 text-xs font-mono font-medium focus:outline-blue-600"
                    placeholder="Enter email or username..."
                  />
                  <div className="bg-blue-600 text-white font-bold px-4 py-2 rounded-lg text-xs">
                    Target: {computed.shardNode}
                  </div>
                </div>
              </div>

              {/* Sharded Data Blocks Grid */}
              <div className="space-y-3">
                <h4 className="font-bold text-xs text-slate-900">Active Shard Data Blocks (Organized in Row Sharding):</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {INITIAL_SHARD_BLOCKS.map((block) => (
                    <div key={block.blockId} className="border border-slate-200 rounded-xl p-4 bg-white shadow-xs font-mono text-[11px]">
                      <div className="flex items-center justify-between border-b border-slate-100 pb-2 mb-2">
                        <span className="font-bold text-blue-700">{block.blockId} (Row #{block.rowIndex})</span>
                        <span className="bg-slate-100 text-slate-700 px-2 py-0.5 rounded text-[10px] font-semibold">{block.serverNode}</span>
                      </div>
                      <div className="space-y-1 text-slate-700">
                        <p><span className="text-slate-400">Username:</span> <span className="font-bold text-slate-900">{block.userUsername}</span></p>
                        <p><span className="text-slate-400">Phone:</span> {block.phoneNumber}</p>
                        <p><span className="text-slate-400">Balance:</span> <span className="font-bold text-emerald-700">€{block.userBalance.toFixed(2)}</span></p>
                        <p><span className="text-slate-400">Tx History:</span> {block.transactionalHistory.join(' | ')}</p>
                        <p><span className="text-slate-400">Logs:</span> {block.logsData.join('; ')}</p>
                        <p><span className="text-slate-400">Session:</span> {block.sessionData}</p>
                        <p><span className="text-slate-400">Event:</span> {block.eventData}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: KAFKA & CACHING */}
          {activeTab === 'kafka' && (
            <div className="space-y-5">
              <div className="p-4 bg-purple-50 border border-purple-200 rounded-xl">
                <h3 className="font-bold text-sm text-purple-950 mb-1 flex items-center">
                  <Radio className="w-4 h-4 mr-1.5 text-purple-700" />
                  Kafka-Based Event Streaming & Multi-Tier Caching Layer
                </h3>
                <p className="text-purple-900 leading-relaxed">
                  Real-time event backbone handling 12,000+ messages per second with zero-loss durability, partition key replication, and write-through Redis balance caching.
                </p>
              </div>

              {/* Kafka Topics List */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  { topic: 'user-events', part: 12, desc: 'User authentication, login sessions, address and KYC validation updates', rate: '2,400 msg/s' },
                  { topic: 'payment-auth', part: 24, desc: 'Card verification, 3D secure challenges, and issuer bank authorization requests', rate: '12,500 msg/s' },
                  { topic: 'transaction-ledger', part: 32, desc: 'ACID double-entry ledger journals, WAL commits, and settlement records', rate: '12,500 msg/s' },
                  { topic: 'fraud-scores', part: 8, desc: 'ML risk feature vectors, velocity counters, and IP anomaly telemetry', rate: '12,500 msg/s' },
                  { topic: 'notifications', part: 6, desc: 'Customer dispatch queues: Order confirmation email, SMS alerts, webhooks', rate: '1,800 msg/s' },
                ].map((item) => (
                  <div key={item.topic} className="border border-slate-200 rounded-xl p-3.5 bg-white shadow-xs">
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="font-bold text-xs text-purple-800 font-mono">{item.topic}</span>
                      <span className="text-[10px] bg-purple-100 text-purple-800 font-semibold px-2 py-0.5 rounded-full">{item.rate}</span>
                    </div>
                    <p className="text-slate-600 text-xs mb-2">{item.desc}</p>
                    <div className="text-[10px] text-slate-500 font-mono">Partitions: {item.part} · Replication Factor: 3</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: ACID & P2P SETTLEMENT */}
          {activeTab === 'acid_saga' && (
            <div className="space-y-4">
              <div className="p-4 bg-amber-50 border border-amber-200 rounded-xl">
                <h3 className="font-bold text-sm text-amber-950 mb-1 flex items-center">
                  <ShieldCheck className="w-4 h-4 mr-1.5 text-amber-800" />
                  ACID Compliance, Distributed 2PC/SAGA, & P2P Settlement
                </h3>
                <p className="text-amber-900 leading-relaxed">
                  High-throughput engines prevent double-spending and balance inconsistencies across sharded instances using atomic 2-Phase Commit and idempotent token keys.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="border border-slate-200 rounded-xl p-4 bg-white">
                  <h4 className="font-bold text-xs text-slate-900 mb-2">ACID Guarantees</h4>
                  <ul className="space-y-1.5 text-slate-600 list-disc list-inside text-xs">
                    <li><strong className="text-slate-900">Atomicity:</strong> All-or-nothing balance debit and merchant credit with Saga compensation.</li>
                    <li><strong className="text-slate-900">Consistency:</strong> Strict balance non-negative constraints enforced at shard schema level.</li>
                    <li><strong className="text-slate-900">Isolation:</strong> Snapshot isolation + row-level pessimistic locking for concurrent payments.</li>
                    <li><strong className="text-slate-900">Durability:</strong> Synchronous Write-Ahead Logging (WAL) replicated across 3 availability zones.</li>
                  </ul>
                </div>

                <div className="border border-slate-200 rounded-xl p-4 bg-white">
                  <h4 className="font-bold text-xs text-slate-900 mb-2">P2P & Instant Settlement Module</h4>
                  <p className="text-slate-600 text-xs leading-relaxed mb-2">
                    Instant SEPA / RTGS settlement engine executing peer-to-peer balance reconciliation in sub-10ms via memory-mapped ledger buffers.
                  </p>
                  <div className="bg-slate-50 p-2 rounded text-[10px] font-mono text-slate-700 border border-slate-100">
                    Idempotency Header: <code className="text-blue-600 font-bold">X-Idempotency-Key: UUIDv4</code>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 5: DJANGO CORE BACKEND ARCHITECTURE */}
          {activeTab === 'django_backend' && (
            <div className="space-y-4">
              <div className="p-4 bg-emerald-950 text-white rounded-xl border border-emerald-800">
                <h3 className="font-bold text-sm text-emerald-300 mb-1 flex items-center">
                  <FileCode className="w-4 h-4 mr-1.5 text-emerald-400" />
                  Django Framework Core Backend Architecture (`backend/`)
                </h3>
                <p className="text-emerald-100 text-xs leading-relaxed">
                  The backend has been implemented in Python using the Django Framework and Django REST Framework (DRF), structuring distributed HTTPE services into modular Django apps with custom Multi-Database Sharding Routers.
                </p>
              </div>

              {/* Django App Tree Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="border border-slate-200 rounded-xl p-4 bg-slate-50 font-mono text-xs">
                  <div className="font-bold text-slate-900 border-b border-slate-200 pb-1.5 mb-2 flex items-center justify-between">
                    <span className="text-blue-700">backend/httpe_core/</span>
                    <span className="text-[10px] bg-blue-100 text-blue-800 px-2 py-0.5 rounded">Django Settings & Router</span>
                  </div>
                  <ul className="space-y-1 text-[11px] text-slate-700">
                    <li>├── <strong className="text-slate-900">settings.py</strong> (Multi-DB Shards 01-04, Kafka, Redis)</li>
                    <li>├── <strong className="text-slate-900">routers.py</strong> (ShardDatabaseRouter: Key Hashing)</li>
                    <li>├── <strong className="text-slate-900">urls.py</strong> (Root URLconf for DRF /api/v1/ routes)</li>
                    <li>├── <strong className="text-slate-900">wsgi.py</strong> &amp; <strong className="text-slate-900">asgi.py</strong> (Async Ingress)</li>
                    <li>└── <strong className="text-slate-900">manage.py</strong> (CLI with custom commands)</li>
                  </ul>
                </div>

                <div className="border border-slate-200 rounded-xl p-4 bg-slate-50 font-mono text-xs">
                  <div className="font-bold text-slate-900 border-b border-slate-200 pb-1.5 mb-2 flex items-center justify-between">
                    <span className="text-emerald-700">backend/apps/</span>
                    <span className="text-[10px] bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded">Modular Django Apps</span>
                  </div>
                  <ul className="space-y-1 text-[11px] text-slate-700">
                    <li>├── <strong className="text-slate-900">apps.products</strong> (Product, Seller, Category models)</li>
                    <li>├── <strong className="text-slate-900">apps.accounts</strong> (ShardBlock, UserShippingAddress)</li>
                    <li>├── <strong className="text-slate-900">apps.transactions</strong> (2PC Engine, WAL, Idempotency)</li>
                    <li>├── <strong className="text-slate-900">apps.fraud_detection</strong> (ML risk scoring under 2ms)</li>
                    <li>└── <strong className="text-slate-900">apps.events</strong> (Kafka producer across 5 topics)</li>
                  </ul>
                </div>
              </div>

              {/* Django Router Code Block */}
              <div className="border border-slate-800 rounded-xl bg-slate-950 p-4 text-slate-200 font-mono text-[11px] overflow-x-auto">
                <div className="text-slate-400 text-[10px] border-b border-slate-800 pb-1 mb-2 flex items-center justify-between">
                  <span>httpe_core/routers.py — Consistent Key Database Router</span>
                  <span className="text-emerald-400">Python 3.12 / Django 5.x</span>
                </div>
                <pre className="text-emerald-300">
{`class ShardDatabaseRouter:
    sharded_apps = {'accounts', 'transactions'}

    def db_for_read(self, model, **hints):
        if model._meta.app_label in self.sharded_apps:
            shard_key = getattr(hints.get('instance'), 'shard_key', None) or get_current_shard_key()
            return compute_shard_database(shard_key) # -> shard_01 .. shard_04
        return 'default'

    def db_for_write(self, model, **hints):
        if model._meta.app_label in self.sharded_apps:
            shard_key = getattr(hints.get('instance'), 'shard_key', None) or get_current_shard_key()
            return compute_shard_database(shard_key)
        return 'default'`}
                </pre>
              </div>

              {/* Django CLI Management Commands */}
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-xs">
                <h4 className="font-bold text-slate-900 mb-2">Django Management CLI Commands:</h4>
                <div className="space-y-2 font-mono text-[11px]">
                  <div className="bg-white p-2 rounded border border-slate-200 flex items-center justify-between">
                    <span className="text-blue-700">python manage.py seed_httpe_data</span>
                    <span className="text-slate-500 text-[10px]">Populates catalog and sharded blocks across all nodes</span>
                  </div>
                  <div className="bg-white p-2 rounded border border-slate-200 flex items-center justify-between">
                    <span className="text-blue-700">python manage.py simulate_httpe_load --target-tps 12500</span>
                    <span className="text-slate-500 text-[10px]">Runs 12,000+ TPS distributed load harness benchmark</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 6: ZETHETA SUBMISSION DOCS */}
          {activeTab === 'zetheta_docs' && (
            <div className="space-y-4">
              <div className="p-4 bg-slate-900 text-white rounded-xl">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-sm flex items-center">
                    <BookOpen className="w-4 h-4 mr-2 text-blue-400" />
                    Zetheta High-Throughput Engine Project Submission
                  </h3>
                  <a
                    href="https://www.zetheta.com/projects/"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center space-x-1 text-xs text-blue-300 hover:text-white underline"
                  >
                    <span>zetheta.com/projects</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
                <p className="text-slate-300 text-xs mt-1">
                  Engine Architecture, Capacity Planning, & Production Deployment Blueprint.
                </p>
              </div>

              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3 font-mono text-xs text-slate-800">
                <div className="border-b border-slate-200 pb-2">
                  <span className="text-blue-700 font-bold">Project Name:</span> HTTPE Distributed Transaction Engine
                </div>
                <div className="border-b border-slate-200 pb-2">
                  <span className="text-blue-700 font-bold">Target Throughput:</span> 12,000+ Sustained TPS with &lt; 8ms P99 Latency
                </div>
                <div className="border-b border-slate-200 pb-2">
                  <span className="text-blue-700 font-bold">Sharding Strategy:</span> Consistent Key Hashing with Dedicated Row-Sharding Storage
                </div>
                <div className="border-b border-slate-200 pb-2">
                  <span className="text-blue-700 font-bold">Event Backbone:</span> Apache Kafka with 5 partition-keyed topics & Redis Hot Cache
                </div>
                <div>
                  <span className="text-blue-700 font-bold">Deployment Target:</span> Kubernetes (EKS/GKE) with Auto-Scaling Pods and Multi-AZ PostgreSQL Shards
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="border-t border-slate-200 pt-4 mt-4 flex items-center justify-between flex-shrink-0 text-xs">
          <span className="text-slate-500">
            HTTPE Specification Compliant with ACID & Key/Row Sharding
          </span>
          <button
            onClick={onClose}
            className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-6 py-2 rounded-full transition-colors cursor-pointer"
          >
            Close Documentation
          </button>
        </div>
      </div>
    </div>
  );
};
