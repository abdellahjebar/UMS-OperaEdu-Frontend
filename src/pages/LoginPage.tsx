import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Shield, AlertCircle } from 'lucide-react';
import { authApi } from '../services/api';
import { useAuthStore } from '../store/auth.store';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import Badge from '../components/ui/Badge';
import type { ErrorResponse } from '../types';

const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

type LoginForm = z.infer<typeof loginSchema>;

export default function LoginPage() {
  const navigate = useNavigate();
  const login = useAuthStore((state) => state.login);
  const [error, setError] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (formData: LoginForm) => {
    setError('');
    setIsLoading(true);

    try {
      const authData = await authApi.login(formData);
      login(authData);
      navigate('/dashboard');
    } catch (err) {
      const errorData = err as ErrorResponse;
      setError(errorData.detail || 'Login failed. Please check your credentials.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-neutral-bg flex items-center justify-center p-4">
      {/* Hero Banner with Gradient */}
      <div className="absolute inset-0 overflow-hidden">
        <div 
          className="absolute inset-0 opacity-5"
          style={{ background: 'linear-gradient(135deg, #102A43 0%, #1C3F60 100%)' }}
        />
      </div>

      <div className="relative z-10 bg-white rounded shadow-lg w-full max-w-md">
        {/* Header with Environment Badge */}
        <div className="px-8 pt-8 pb-6 border-b border-neutral-divider">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Shield className="w-6 h-6 text-primary" />
              <Badge variant="info" size="sm">Development</Badge>
            </div>
          </div>
          
          <h1 className="text-3xl font-serif font-bold text-primary mb-2">
            University Management System
          </h1>
          <p className="text-neutral-text">Sign In to Your Account</p>
        </div>

        {/* Form */}
        <div className="px-8 py-6">
          {error && (
            <div className="mb-6 bg-red-50 border border-red-200 rounded p-4 flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-danger flex-shrink-0 mt-0.5" />
              <p className="text-sm text-danger">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <Input
              {...register('email')}
              type="email"
              label="Email Address"
              placeholder="admin@testuniversity.edu"
              error={errors.email?.message}
            />

            <Input
              {...register('password')}
              type="password"
              label="Password"
              placeholder="Enter your password"
              error={errors.password?.message}
            />

            <Button
              type="submit"
              variant="primary"
              size="lg"
              className="w-full"
              isLoading={isLoading}
            >
              Sign In
            </Button>
          </form>

          {/* Test Credentials */}
          <div className="mt-6 pt-6 border-t border-neutral-divider">
            <p className="text-sm text-neutral-text text-center mb-2">Test Credentials:</p>
            <p className="text-xs font-mono text-center text-neutral-body bg-neutral-bg px-3 py-2 rounded">
              admin@testuniversity.edu / Student@123
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="px-8 py-4 bg-neutral-bg border-t border-neutral-divider rounded-b">
          <div className="flex items-center justify-center gap-4 text-xs text-neutral-text">
            <span>Test University</span>
            <span>•</span>
            <span>Secure Access</span>
          </div>
        </div>
      </div>
    </div>
  );
}
