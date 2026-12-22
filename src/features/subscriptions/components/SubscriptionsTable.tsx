import { Badge } from '@/components/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from '@/components/ui/table';
import { formatDate, formatMoney } from '@/lib/formatters';
import type { BillingCycle, Subscription } from '../types';

const BILLING_CYCLE_LABELS: Record<BillingCycle, string> = {
  WEEKLY: 'Weekly',
  MONTHLY: 'Monthly',
  YEARLY: 'Yearly'
};

type SubscriptionsTableProps = {
  subscriptions: Subscription[];
};

const SubscriptionsTable = ({ subscriptions }: SubscriptionsTableProps) => {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Service</TableHead>
          <TableHead>Cost</TableHead>
          <TableHead>Billing</TableHead>
          <TableHead>Next payment</TableHead>
          <TableHead>Status</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {subscriptions.map(subscription => (
          <TableRow key={subscription.id}>
            <TableCell className="font-medium">
              {subscription.service.name}
            </TableCell>
            <TableCell>
              {formatMoney(subscription.totalCost, subscription.currency)}
            </TableCell>
            <TableCell>
              {BILLING_CYCLE_LABELS[subscription.billingCycle]}
            </TableCell>
            <TableCell>{formatDate(subscription.nextBillingDate)}</TableCell>
            <TableCell>
              <Badge
                variant={
                  subscription.status === 'ACTIVE' ? 'default' : 'secondary'
                }
              >
                {subscription.status === 'ACTIVE' ? 'Active' : 'Cancelled'}
              </Badge>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
};

export default SubscriptionsTable;
