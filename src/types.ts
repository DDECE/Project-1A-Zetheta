export interface ChocolateItem {
  id: string;
  title: string;
  brand: string;
  priceEUR: number;
  priceUSD: number;
  approxPriceUSD: string;
  originalPriceEUR?: number;
  rating: number;
  ratingCount: number;
  condition: string;
  quantityAvailable: number;
  quantitySold: number;
  seller: {
    name: string;
    positiveFeedback: string;
    totalFeedback: number;
  };
  image: string;
  description: string;
  details: {
    weight: string;
    flavor: string;
    origin: string;
    cocoaPercentage: string;
  };
  activeOfferText?: string;
}

export interface UserShippingInfo {
  email: string;
  country: string;
  firstName: string;
  lastName: string;
  streetAddress: string;
  securityCode: string; // As requested: instead of street address 2, replaced with security code
  zipCode: string;
  city: string;
  countryCode: string;
  phone: string;
}

export interface PaymentCardInfo {
  cardNumber: string;
  expirationDate: string;
  securityCode: string;
  cardholderName: string;
  billingAddress: string;
}

export interface ShardBlock {
  blockId: string;
  shardKey: string;
  userUsername: string;
  phoneNumber: string;
  userBalance: number;
  transactionalHistory: string[];
  logsData: string[];
  sessionData: string;
  eventData: string;
  serverNode: string;
  rowIndex: number;
}

export interface HTTPEKafkaEvent {
  id: string;
  timestamp: string;
  topic: 'user-events' | 'payment-auth' | 'transaction-ledger' | 'fraud-scores' | 'notifications';
  partition: number;
  offset: number;
  key: string;
  payload: Record<string, any>;
  status: 'PENDING' | 'COMMITTED' | 'REPLICATED' | 'FAILED';
}

export interface TransactionStepLog {
  step: number;
  title: string;
  service: string;
  status: 'pending' | 'success' | 'failed' | 'processing';
  details: string;
  timestamp: string;
  latencyMs: number;
}
