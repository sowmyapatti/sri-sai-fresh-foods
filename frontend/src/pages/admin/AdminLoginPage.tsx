import { useState, type FormEvent } from 'react';
import { Lock, Mail } from 'lucide-react';
import { BrandLogo } from '../../components/common/BrandLogo';
import { Input } from '../../components/common/Input';
import { Button } from '../../components/common/Button';

export function AdminLoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-cream px-4 py-12">
      <div className="w-full max-w-md rounded-2xl border border-brown/10 bg-white p-8 shadow-lg">
        <div className="flex flex-col items-center text-center mb-8">
          <BrandLogo size="lg" className="mb-4" />
          <h1 className="font-display text-2xl font-bold text-brown">Admin Portal</h1>
          <p className="mt-1 text-sm text-brown-light">
            Sign in to manage Sri Sai Fresh Foods
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Email Address"
            type="email"
            placeholder="admin@srisaifreshfoods.com"
            icon={<Mail className="h-4 w-4" />}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <Input
            label="Password"
            type="password"
            placeholder="••••••••"
            icon={<Lock className="h-4 w-4" />}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <Button type="submit" variant="primary" size="lg" className="w-full mt-2">
            Sign In
          </Button>
        </form>
      </div>
    </div>
  );
}
