import React, { useState, useEffect } from 'react';
import { ChocolateItem, UserShippingInfo, PaymentCardInfo, TransactionStepLog } from '../types';
import { computeShardId, evaluateFraudScore } from '../services/httpeEngine';
import {
  CheckCircle2,
  XCircle,
  Clock,
  Terminal,
  Server,
  Building2,
  ShieldCheck,
  Zap,
  ArrowRight,
  Database,
  RefreshCw,
} from 'lucide-react';

interface TransactionProgressModalProps {
  isOpen: boolean;
  onClose: () => void;
  item: ChocolateItem;
  quantity: number;
  shipping: UserShippingInfo;
  card: PaymentCardInfo;
  userBalance: number;
  setUserBalance: (balance: number) => void;
  onOrderComplete: (txId: string) => void;
}

export const TransactionProgressModal: React.FC<TransactionProgressModalProps> = ({
  isOpen,
  onClose,
  item,
  quantity,
  shipping,
  card,
  userBalance,
  setUserBalance,
  onOrderComplete,
}) => {
  const [currentStep, setCurrentStep] = useState<number>(3); // Starts at Step 3 (Terminal view)
  const [terminalLogs, setTerminalLogs] = useState<string[]>([]);
  const [testBalanceMode, setTestBalanceMode] = useState<'sufficient' | 'insufficient'>(
    userBalance >= item.priceEUR * quantity ? 'sufficient' : 'insufficient'
  );
  const [isProcessing, setIsProcessing] = useState<boolean>(true);
  const [txOutcome, setTxOutcome] = useState<'success' | 'rejected' | null>(null);
  const [txId] = useState<string>(() => `TX-${Math.floor(100000 + Math.random() * 900000)}`);
  const [kafkaOffset] = useState<number>(() => Math.floor(200000 + Math.random() * 50000));

  const totalEUR = item.priceEUR * quantity;
  const shardInfo = computeShardId(shipping.email);
  const fraudAssessment = evaluateFraudScore(shipping, card, totalEUR);

  useEffect(() => {
    if (!isOpen) {
      setCurrentStep(3);
      setTerminalLogs([]);
      setIsProcessing(true);
      setTxOutcome(null);
      return;
    }

    let isMounted = true;
    const addLog = (text: string) => {
      if (isMounted) {
        setTerminalLogs((prev) => [...prev, `[${new Date().toISOString().slice(11, 23)}] ${text}`]);
      }
    };

    const runEngineFlow = async () => {
      // STEP 3: API Gateway & Payment Provider Terminal View
      setCurrentStep(3);
      addLog(`[API-GATEWAY] Ingress POST /api/v1/checkout/process`);
      addLog(`[IDEMPOTENCY] Key: IDEMP-${txId} (Registered in Redis Cluster Cache)`);
      addLog(`[USER-SERVICE] Authenticated: ${shipping.email} (Shard: ${shardInfo.shardNode})`);
      addLog(`[FRAUD-DETECTION] ML Model: ${fraudAssessment.modelName} Risk Score: ${fraudAssessment.score}`);
      addLog(`[PAYMENT-PROVIDER] Terminal Session Initiated: TERM-POS-EUR-994`);

      await new Promise((r) => setTimeout(r, 1600));
      if (!isMounted) return;

      // STEP 4: Payment Network & Acquirer & Bank Approval Request
      setCurrentStep(4);
      addLog(`[PAYMENT-NETWORK] Routing through Visa/Mastercard Global Network`);
      addLog(`[ACQUIRER] Acquirer Bank: Deutsche Bank AG Clearing Engine`);
      addLog(`[KAFKA-PRODUCER] Dispatched event to topic 'payment-auth' (Offset: ${kafkaOffset})`);
      addLog(`[BANK-GATEWAY] Requesting authorization for EUR ${totalEUR.toFixed(2)} from Issuer Bank...`);

      await new Promise((r) => setTimeout(r, 1800));
      if (!isMounted) return;

      // STEP 5: Bank Verification of Balance
      setCurrentStep(5);
      const effectiveBalance = testBalanceMode === 'sufficient' ? Math.max(userBalance, totalEUR + 50) : totalEUR - 5;

      if (testBalanceMode === 'sufficient') {
        // SUCCESS CASE
        addLog(`[ISSUER-BANK] Funds verification SUCCESS. Available: €${effectiveBalance.toFixed(2)} (Req: €${totalEUR.toFixed(2)})`);
        addLog(`[TRANSACTION-SERVICE] ACID 2-Phase Commit Initiated (Phase 1: PREPARED)`);
        addLog(`[SHARD-ENGINE] Row-sharding block ${shardInfo.shardNode} locked with distributed lease`);
        addLog(`[ACCOUNT-SERVICE] Debited EUR ${totalEUR.toFixed(2)} from account ${shipping.email}`);
        addLog(`[TRANSACTION-SERVICE] ACID 2PC Phase 2: COMMITTED (WAL flush to disk: 0.8ms)`);
        addLog(`[NOTIFICATION-SERVICE] SMS & Email confirmation dispatched via Kafka topic 'notifications'`);
        
        setIsProcessing(false);
        setTxOutcome('success');
        const newBal = effectiveBalance - totalEUR;
        setUserBalance(newBal);
        onOrderComplete(txId);
      } else {
        // REJECTION CASE
        addLog(`[ISSUER-BANK] Funds verification FAILED: INSUFFICIENT_FUNDS (Available: €${effectiveBalance.toFixed(2)}, Required: €${totalEUR.toFixed(2)})`);
        addLog(`[BANK-GATEWAY] Bank notified Payment Provider: Transaction Declined (Error Code: 51)`);
        addLog(`[PAYMENT-PROVIDER] Payment Provider notifying client: REJECTED`);
        addLog(`[TRANSACTION-SERVICE] Saga Compensation executed: Rolled back state safely`);

        setIsProcessing(false);
        setTxOutcome('rejected');
      }
    };

    runEngineFlow();

    return () => {
      isMounted = false;
    };
  }, [isOpen, testBalanceMode]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto font-sans">
      <div className="bg-white rounded-2xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-slate-200 relative my-8 animate-in fade-in duration-200">
        
        {/* Header with Live Status */}
        <div className="flex items-center justify-between border-b border-slate-200 pb-4 mb-5">
          <div>
            <div className="flex items-center space-x-2">
              <span className="bg-blue-50 text-blue-700 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase border border-blue-200">
                HTTPE Live Pipeline
              </span>
              <span className="text-xs text-slate-500 font-mono">TX: {txId}</span>
            </div>
            <h2 className="text-xl font-bold text-slate-900 mt-1">
              Payment & Settlement Workflow
            </h2>
          </div>

          {/* Test Balance Switch */}
          <div className="flex items-center space-x-1.5 bg-slate-100 p-1 rounded-lg text-xs border border-slate-200">
            <button
              onClick={() => setTestBalanceMode('sufficient')}
              className={`px-2.5 py-1 rounded-md font-medium transition-colors ${
                testBalanceMode === 'sufficient' ? 'bg-white text-emerald-800 shadow-xs font-bold' : 'text-slate-600'
              }`}
            >
              Test: Sufficient
            </button>
            <button
              onClick={() => setTestBalanceMode('insufficient')}
              className={`px-2.5 py-1 rounded-md font-medium transition-colors ${
                testBalanceMode === 'insufficient' ? 'bg-white text-red-800 shadow-xs font-bold' : 'text-slate-600'
              }`}
            >
              Test: Insufficient
            </button>
          </div>
        </div>

        {/* Workflow Progress Steps Visualizer */}
        <div className="grid grid-cols-3 gap-2 mb-5 text-xs">
          {/* Step 3 */}
          <div
            className={`p-3 rounded-lg border flex items-center space-x-2.5 transition-all ${
              currentStep === 3
                ? 'bg-blue-50 border-blue-500 text-blue-900 ring-2 ring-blue-100'
                : currentStep > 3
                ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                : 'bg-slate-50 border-slate-200 text-slate-400'
            }`}
          >
            <Terminal className="w-4 h-4 flex-shrink-0" />
            <div>
              <p className="font-bold text-[11px]">Step 3: Terminal View</p>
              <p className="text-[10px] opacity-80">API Gateway & POS</p>
            </div>
          </div>

          {/* Step 4 */}
          <div
            className={`p-3 rounded-lg border flex items-center space-x-2.5 transition-all ${
              currentStep === 4
                ? 'bg-blue-50 border-blue-500 text-blue-900 ring-2 ring-blue-100'
                : currentStep > 4
                ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                : 'bg-slate-50 border-slate-200 text-slate-400'
            }`}
          >
            <Building2 className="w-4 h-4 flex-shrink-0" />
            <div>
              <p className="font-bold text-[11px]">Step 4: Bank Network</p>
              <p className="text-[10px] opacity-80">Acquirer & Routing</p>
            </div>
          </div>

          {/* Step 5 */}
          <div
            className={`p-3 rounded-lg border flex items-center space-x-2.5 transition-all ${
              currentStep === 5
                ? txOutcome === 'success'
                  ? 'bg-emerald-50 border-emerald-500 text-emerald-900 ring-2 ring-emerald-100'
                  : txOutcome === 'rejected'
                  ? 'bg-red-50 border-red-500 text-red-900 ring-2 ring-red-100'
                  : 'bg-amber-50 border-amber-500 text-amber-900 ring-2 ring-amber-100'
                : 'bg-slate-50 border-slate-200 text-slate-400'
            }`}
          >
            <Database className="w-4 h-4 flex-shrink-0" />
            <div>
              <p className="font-bold text-[11px]">Step 5: Balance Check</p>
              <p className="text-[10px] opacity-80">
                {txOutcome === 'success' ? 'Approved' : txOutcome === 'rejected' ? 'Rejected' : 'Verifying...'}
              </p>
            </div>
          </div>
        </div>

        {/* STEP 3 DETAILS: Terminal View showing exact four data blocks */}
        <div className="bg-slate-950 text-slate-100 rounded-xl p-4 mb-4 font-mono text-[11px] shadow-inner border border-slate-800">
          <div className="flex items-center justify-between text-slate-400 border-b border-slate-800 pb-2 mb-3">
            <span className="flex items-center text-xs font-semibold text-emerald-400">
              <Terminal className="w-3.5 h-3.5 mr-1.5" />
              Payment Provider Terminal Inspection (Step 3)
            </span>
            <span className="text-[10px] text-slate-500">Kafka Topic: payment-auth</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3 text-[11px]">
            {/* 1. Card Details */}
            <div className="bg-slate-900 p-2.5 rounded border border-slate-800">
              <span className="text-blue-400 font-bold block mb-1">1. Card Details:</span>
              <p className="text-slate-300">PAN: {card.cardNumber}</p>
              <p className="text-slate-300">Exp: {card.expirationDate} | CVV: ***</p>
              <p className="text-slate-300">Holder: {card.cardholderName}</p>
            </div>

            {/* 2. Transaction Information */}
            <div className="bg-slate-900 p-2.5 rounded border border-slate-800">
              <span className="text-blue-400 font-bold block mb-1">2. Transaction Info:</span>
              <p className="text-slate-300">Amount: EUR {totalEUR.toFixed(2)} (Qty: {quantity})</p>
              <p className="text-slate-300">Item: {item.brand} ({item.id})</p>
              <p className="text-slate-300">Currency: EUR (Eurozone SEPA)</p>
            </div>

            {/* 3. Security Data */}
            <div className="bg-slate-900 p-2.5 rounded border border-slate-800">
              <span className="text-amber-400 font-bold block mb-1">3. Security Data:</span>
              <p className="text-slate-300">KYC Code: {shipping.securityCode}</p>
              <p className="text-slate-300">ML Risk: {fraudAssessment.score} ({fraudAssessment.status})</p>
              <p className="text-slate-300">Idempotency: IDEMP-{txId}</p>
            </div>

            {/* 4. Terminal Data */}
            <div className="bg-slate-900 p-2.5 rounded border border-slate-800">
              <span className="text-purple-400 font-bold block mb-1">4. Terminal Data:</span>
              <p className="text-slate-300">POS ID: POS-EUR-FRA-9921</p>
              <p className="text-slate-300">Cluster Node: {shardInfo.shardNode}</p>
              <p className="text-slate-300">Acquirer: Deutsche Bank AG</p>
            </div>
          </div>

          {/* Real-time Streaming Logs */}
          <div className="bg-black/90 rounded p-2.5 text-[10px] space-y-1 max-h-32 overflow-y-auto text-emerald-400 border border-slate-800">
            {terminalLogs.map((log, idx) => (
              <p key={idx}>{log}</p>
            ))}
          </div>
        </div>

        {/* STEP 5 OUTCOME NOTIFICATION POPUP */}
        {txOutcome === 'success' && (
          <div className="bg-emerald-50 border border-emerald-300 rounded-xl p-4 flex items-start space-x-3 text-xs animate-in zoom-in-95">
            <CheckCircle2 className="w-6 h-6 text-emerald-600 flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <h4 className="font-bold text-emerald-900 text-sm">
                Payment Accepted & Order Confirmed!
              </h4>
              <p className="text-emerald-800 mt-1">
                The bank approved the transaction of <span className="font-bold">EUR {totalEUR.toFixed(2)}</span>. 
                Payment provider accepted the payment and recorded with ACID compliance in shard <span className="font-mono font-semibold">{shardInfo.shardNode}</span>.
              </p>
              <div className="mt-3 flex items-center space-x-3">
                <button
                  onClick={onClose}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-5 py-2 rounded-full shadow-sm cursor-pointer"
                >
                  Continue Shopping
                </button>
              </div>
            </div>
          </div>
        )}

        {txOutcome === 'rejected' && (
          <div className="bg-red-50 border border-red-300 rounded-xl p-4 flex items-start space-x-3 text-xs animate-in zoom-in-95">
            <XCircle className="w-6 h-6 text-red-600 flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <h4 className="font-bold text-red-900 text-sm">
                Payment Request Rejected by Bank (Insufficient Funds)
              </h4>
              <p className="text-red-800 mt-1">
                The bank notified the payment provider that there are not enough funds in your balance. 
                The payment provider has declined this request. No charges were made.
              </p>
              <div className="mt-3 flex items-center space-x-3">
                <button
                  onClick={() => {
                    setTestBalanceMode('sufficient');
                  }}
                  className="bg-red-600 hover:bg-red-700 text-white font-bold px-4 py-2 rounded-full shadow-sm cursor-pointer"
                >
                  Retry with Sufficient Funds
                </button>
                <button
                  onClick={onClose}
                  className="bg-white border border-slate-300 text-slate-700 px-4 py-2 rounded-full font-medium hover:bg-slate-50"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}

        {isProcessing && (
          <div className="flex items-center justify-center space-x-2 text-xs text-slate-600 py-3">
            <RefreshCw className="w-4 h-4 text-blue-600 animate-spin" />
            <span>Processing ACID transaction through distributed HTTPE engine...</span>
          </div>
        )}
      </div>
    </div>
  );
};
