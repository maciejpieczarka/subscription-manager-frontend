import { queryOptions, useQuery } from '@tanstack/react-query';
import { getSubscriptions } from './subscriptions';

export const subscriptionKeys = {
  all: ['subscriptions'] as const,
  list: () => [...subscriptionKeys.all, 'list'] as const
};

export const subscriptionsQueryOptions = () =>
  queryOptions({
    queryKey: subscriptionKeys.list(),
    queryFn: getSubscriptions
  });

export function useSubscriptions() {
  return useQuery(subscriptionsQueryOptions());
}
