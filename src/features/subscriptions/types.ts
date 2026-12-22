export type SubscriptionStatus = 'ACTIVE' | 'CANCELLED';
export type BillingCycle = 'WEEKLY' | 'MONTHLY' | 'YEARLY';

export type SubscriptionService = {
  id: number;
  name: string;
  category: string;
  logoUrl: string | null;
  ownerId: number | null;
  global: boolean;
};

export type Subscription = {
  id: number;
  service: SubscriptionService;
  ownerId: number;
  totalCost: number;
  totalAmountInUserCurrency: number;
  currency: string;
  billingCycle: BillingCycle;
  nextBillingDate: string; // "YYYY-MM-DD"
  status: SubscriptionStatus;
  createdAt: string;
};
