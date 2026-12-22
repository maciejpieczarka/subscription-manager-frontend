import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { getErrorMessage } from '@/lib/api/client';
import { useSubscriptions } from '../api/use-subscriptions';
import SubscriptionsTable from '../components/SubscriptionsTable';

const SubscriptionsPage = () => {
  const { data, isLoading, isError, error, refetch } = useSubscriptions();

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold">Subscriptions</h1>
        <p className="text-sm text-muted-foreground">
          Track what you pay for and when.
        </p>
      </div>

      {isLoading && (
        <div className="flex flex-col gap-2">
          <Skeleton className="h-12 w-full" />
          <Skeleton className="h-12 w-full" />
          <Skeleton className="h-12 w-full" />
        </div>
      )}

      {isError && (
        <div
          role="alert"
          className="flex items-center justify-between rounded-md border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive"
        >
          <span>{getErrorMessage(error)}</span>
          <Button variant="outline" size="sm" onClick={() => refetch()}>
            Retry
          </Button>
        </div>
      )}

      {data && data.length === 0 && (
        <div className="rounded-md border border-dashed py-16 text-center text-muted-foreground">
          No subscriptions yet.
        </div>
      )}

      {data && data.length > 0 && <SubscriptionsTable subscriptions={data} />}
    </div>
  );
};

export default SubscriptionsPage;
