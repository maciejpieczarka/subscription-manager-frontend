import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useNavigate } from 'react-router';
import { Loader2Icon } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import FormField from '@/components/common/FormField';
import { getErrorMessage } from '@/lib/api/client';
import { useRegister } from '../api/use-register';
import { registerSchema, type RegisterFormValues } from '../schemas';
import type { RegisterRequest } from '../types';

const RegisterForm = () => {
  const navigate = useNavigate();
  const registerMutation = useRegister();

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      email: '',
      username: '',
      password: '',
      confirmPassword: '',
      defaultCurrency: 'PLN'
    }
  });

  const onSubmit = (values: RegisterFormValues) => {
    const payload: RegisterRequest = {
      email: values.email,
      username: values.username,
      password: values.password,
      defaultCurrency: values.defaultCurrency
    };
    registerMutation.mutate(payload, {
      onSuccess: () => {
        toast.success('Account created. You can now log in.');
        navigate('/login', { replace: true });
      }
    });
  };

  const isPending = registerMutation.isPending;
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
        id="username"
        label="Username"
        placeholder="john_doe"
        autoComplete="username"
        disabled={isPending}
        error={errors.username?.message}
        {...register('username')}
      />
      <FormField
        id="defaultCurrency"
        label="Default currency"
        placeholder="PLN"
        maxLength={3}
        className="uppercase"
        disabled={isPending}
        error={errors.defaultCurrency?.message}
        {...register('defaultCurrency')}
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
      <FormField
        id="confirmPassword"
        label="Confirm password"
        type="password"
        autoComplete="new-password"
        disabled={isPending}
        error={errors.confirmPassword?.message}
        {...register('confirmPassword')}
      />

      {registerMutation.isError && (
        <p
          role="alert"
          className="rounded-md border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive"
        >
          {getErrorMessage(registerMutation.error)}
        </p>
      )}

      <Button type="submit" disabled={isPending} className="w-full">
        {isPending && <Loader2Icon className="animate-spin" />}
        {isPending ? 'Creating account...' : 'Create account'}
      </Button>
    </form>
  );
};

export default RegisterForm;
