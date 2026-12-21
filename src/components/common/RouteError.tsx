import { isRouteErrorResponse, Link, useRouteError } from 'react-router';
import { buttonVariants } from '@/components/ui/button';

const RouteError = () => {
  const error = useRouteError();

  let title = 'Something went wrong';
  let message = 'An unexpected error has occured.';

  if (isRouteErrorResponse(error)) {
    title = `Błąd ${error.status}`;
    message = error.statusText;
  } else if (error instanceof Error) {
    message = error.message;
  }

  return (
    <div className="flex flex-col items-center gap-4 py-20 text-center">
      <h1 className="text-2xl font-semibold">{title}</h1>
      <p className="text-muted-foreground">{message}</p>

      <Link
        to="/"
        className={buttonVariants({ variant: 'default', size: 'sm' })}
      >
        Back to the Homepage
      </Link>
    </div>
  );
};

export default RouteError;
