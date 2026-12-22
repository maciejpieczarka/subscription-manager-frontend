import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { AlertCircleIcon, Loader2Icon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import FormField from '@/components/common/FormField';
import { getErrorMessage } from '@/lib/api/client';
import { useLogin } from '../api/use-login';
import { loginSchema, type LoginFormValues } from '../schemas';
import { Alert, AlertTitle } from '@/components/ui/alert';

const LoginForm = () => {
  const loginMutation = useLogin();

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '' }
  });

  const onSubmit = (values: LoginFormValues) => {
    loginMutation.mutate(values);
  };

  const isPending = loginMutation.isPending;

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="flex flex-col gap-4"
    >
      <FormField
        id="email"
        label="Email"
        type="email"
        placeholder="john@example.com"
        autoComplete="email"
        disabled={isPending}
        error={errors.email?.message}
        {...register('email')}
      />
      <FormField
        id="password"
        label="Password"
        type="password"
        autoComplete="new-password"
        disabled={isPending}
        error={errors.password?.message}
        {...register('password')}
      />

      {loginMutation.isError && (
        <Alert variant="destructive" className="max-w-md">
          <AlertCircleIcon />
          <AlertTitle>{getErrorMessage(loginMutation.error)}</AlertTitle>
        </Alert>
      )}

      <Button type="submit" disabled={isPending} className="w-full">
        {isPending && <Loader2Icon className="animate-spin" />}
        {isPending ? 'Logging in...' : 'Log in'}
      </Button>
    </form>
  );
};

export default LoginForm;
