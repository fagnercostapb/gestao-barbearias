'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Scissors, Calendar, Users, BarChart3 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { initializeSampleData } from '@/lib/storage';

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    // Inicializa dados de exemplo e redireciona para dashboard
    initializeSampleData();
    router.push('/dashboard');
  }, [router]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-4">
      <div className="max-w-4xl w-full">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-6">
            <div className="p-4 bg-gradient-to-br from-amber-500 to-orange-500 rounded-2xl shadow-2xl">
              <Scissors className="w-16 h-16 text-white" />
            </div>
          </div>
          
          <h1 className="text-5xl sm:text-6xl font-bold text-white mb-4">
            BarberPro
          </h1>
          <p className="text-xl text-slate-300 mb-8">
            Sistema completo de gestão para barbearias
          </p>
          
          <Button
            onClick={() => router.push('/dashboard')}
            className="bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white px-8 py-6 text-lg shadow-2xl"
          >
            Acessar Sistema
          </Button>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-6 text-center hover:bg-slate-800/70 transition-all">
            <div className="flex items-center justify-center mb-4">
              <div className="p-3 bg-amber-500/20 rounded-xl">
                <Calendar className="w-8 h-8 text-amber-400" />
              </div>
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">Agendamentos</h3>
            <p className="text-sm text-slate-400">
              Gerencie horários e serviços com facilidade
            </p>
          </div>

          <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-6 text-center hover:bg-slate-800/70 transition-all">
            <div className="flex items-center justify-center mb-4">
              <div className="p-3 bg-blue-500/20 rounded-xl">
                <Users className="w-8 h-8 text-blue-400" />
              </div>
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">CRM Clientes</h3>
            <p className="text-sm text-slate-400">
              Histórico completo e gestão de clientes
            </p>
          </div>

          <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-6 text-center hover:bg-slate-800/70 transition-all">
            <div className="flex items-center justify-center mb-4">
              <div className="p-3 bg-green-500/20 rounded-xl">
                <BarChart3 className="w-8 h-8 text-green-400" />
              </div>
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">Relatórios</h3>
            <p className="text-sm text-slate-400">
              Acompanhe faturamento e desempenho
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
