'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from "@/components/ui/button";

// Get the admin password from environment variable
const ADMIN_PASSWORD = process.env.NEXT_PUBLIC_ADMIN_PASSWORD || '';

export default function AdminLogin() {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Log for debugging (will remove in production)
    console.log('Entered password:', password);
    console.log('Admin password available:', !!ADMIN_PASSWORD);
    
    // Clean up both passwords by removing any whitespace
    const cleanPassword = password.trim();
    const cleanExpectedPassword = ADMIN_PASSWORD.trim();
    
    if (cleanPassword === cleanExpectedPassword) {
      // Store authentication in cookie with expiration
      const expirationDate = new Date();
      expirationDate.setHours(expirationDate.getHours() + 24); // 24 hour expiration
      document.cookie = `sabioadv_admin_auth=true; path=/; expires=${expirationDate.toUTCString()}; Secure; SameSite=Strict`;
      // Redirect to analytics
      router.push('/admin/analytics');
    } else {
      setError('Senha incorreta');
      setPassword('');
    }
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center px-4">
      <div className="max-w-md w-full space-y-8">
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-[#a3ff00]">
            Área Administrativa
          </h2>
          <p className="mt-2 text-center text-sm text-[#f5f5f0]">
            Digite a senha para acessar as análises
          </p>
        </div>
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="rounded-md shadow-sm -space-y-px">
            <div>
              <label htmlFor="password" className="sr-only">
                Senha
              </label>
              <input
                id="password"
                name="password"
                type="password"
                required
                className="appearance-none rounded-lg relative block w-full px-3 py-2 border border-[#a3ff00]/20 placeholder-gray-500 text-white bg-black focus:outline-none focus:ring-[#a3ff00] focus:border-[#a3ff00] focus:z-10 sm:text-sm"
                placeholder="Digite a senha"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>

          {error && (
            <div className="text-red-500 text-sm text-center">
              {error}
            </div>
          )}

          <div>
            <Button
              type="submit"
              className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-black bg-[#a3ff00] hover:bg-[#a3ff00]/80 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#a3ff00]"
            >
              Entrar
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
} 