import { ShardBlock, HTTPEKafkaEvent, TransactionStepLog, UserShippingInfo, PaymentCardInfo } from '../types';

// Key-based Hash ring calculation
export function computeShardId(key: string, numShards: number = 4): { shardIndex: number; shardNode: string } {
  let hash = 0;
  for (let i = 0; i < key.length; i++) {
    hash = (hash << 5) - hash + key.charCodeAt(i);
    hash |= 0;
  }
  const shardIndex = Math.abs(hash) % numShards;
  const nodes = ['Shard-Node-01 (Frankfurt)', 'Shard-Node-02 (Dublin)', 'Shard-Node-03 (Amsterdam)', 'Shard-Node-04 (Zurich)'];
  return { shardIndex, shardNode: nodes[shardIndex] };
}

// Initial Database Shards with Key-based and Row-based structure
export const INITIAL_SHARD_BLOCKS: ShardBlock[] = [
  {
    blockId: 'BLK-00918',
    shardKey: 'derindaja5@gmail.com',
    userUsername: 'derindaja',
    phoneNumber: '+49 176 8923011',
    userBalance: 850.00,
    transactionalHistory: ['TX-9901 (+€500.00 Deposit)', 'TX-9942 (-€34.50 Godiva Dark)'],
    logsData: ['[AUTH] OAuth token refreshed at Frankfurt edge', '[KYC] Level 2 Tier Verified'],
    sessionData: 'SESS-EU-781a9f029bc (Active: Chrome 126)',
    eventData: 'KAFKA_OFFSET_104928: User logged in',
    serverNode: 'Shard-Node-01 (Frankfurt)',
    rowIndex: 0,
  },
  {
    blockId: 'BLK-00919',
    shardKey: 'alice.schmidt@berlin.de',
    userUsername: 'aschmidt_99',
    phoneNumber: '+49 151 4455667',
    userBalance: 1240.50,
    transactionalHistory: ['TX-8801 (-€11.49 Ferrero Rocher)', 'TX-8910 (-€78.00 Godiva Gold)'],
    logsData: ['[PAYMENT] Visa 3D Secure 2.2 challenge validated', '[CACHE] Balance hot-cached in Redis Cluster'],
    sessionData: 'SESS-EU-331e88102ca (Active: Firefox 128)',
    eventData: 'KAFKA_OFFSET_104930: Cart updated',
    serverNode: 'Shard-Node-01 (Frankfurt)',
    rowIndex: 1,
  },
  {
    blockId: 'BLK-00920',
    shardKey: 'marc.dubois@paris.fr',
    userUsername: 'marcdubois',
    phoneNumber: '+33 6 12 34 56 78',
    userBalance: 42.00,
    transactionalHistory: ['TX-7712 (-€9.99 Milka Oreo)', 'TX-7750 (-€25.00 P2P Transfer)'],
    logsData: ['[FRAUD] Low risk score 0.04 evaluated via XGBoost engine', '[AUDIT] ACID WAL committed'],
    sessionData: 'SESS-EU-9921c5f891b (Active: Safari 17.5)',
    eventData: 'KAFKA_OFFSET_104935: Order placed',
    serverNode: 'Shard-Node-02 (Dublin)',
    rowIndex: 0,
  },
  {
    blockId: 'BLK-00921',
    shardKey: 'elena.rossi@milano.it',
    userUsername: 'elena_rossi',
    phoneNumber: '+39 340 1234567',
    userBalance: 5120.00,
    transactionalHistory: ['TX-6610 (+€2,000.00 Wire)', 'TX-6632 (-€24.99 Lindt Swiss)'],
    logsData: ['[SETTLEMENT] SEPA Instant clearing batch sync', '[2PC] Phase 1 Prepared, Phase 2 Committed'],
    sessionData: 'SESS-EU-4409b621ae8 (Active: Mobile App)',
    eventData: 'KAFKA_OFFSET_104941: Settlement dispatched',
    serverNode: 'Shard-Node-03 (Amsterdam)',
    rowIndex: 0,
  },
];

// Fraud Detection ML Risk Scoring
export function evaluateFraudScore(shipping: UserShippingInfo, card: PaymentCardInfo, amount: number) {
  let score = 0.02; // Baseline clean
  const factors: string[] = ['IP Location matching Germany edge gateway'];

  if (amount > 100) {
    score += 0.04;
    factors.push('High value basket check');
  }

  if (card.cardNumber.startsWith('4000')) {
    score += 0.01;
    factors.push('Visa 3DS Verified token');
  }

  if (shipping.securityCode && shipping.securityCode.length >= 3) {
    score -= 0.01;
    factors.push('User security code validated against sharded block');
  }

  return {
    score: Math.min(Math.max(score, 0.01), 0.99),
    status: score < 0.35 ? 'APPROVED_LOW_RISK' : score < 0.70 ? 'MANUAL_REVIEW' : 'DECLINED_HIGH_RISK',
    factors,
    modelName: 'HTTPE-FraudNet-v4.2 (LightGBM/XGBoost)',
    inferenceLatencyMs: 1.4,
  };
}
