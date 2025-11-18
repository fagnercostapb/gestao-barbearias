'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Calendar, Users, DollarSign, TrendingUp, Clock, CheckCircle } from 'lucide-react';
import Navbar from '@/components/custom/navbar';
import StatsCard from '@/components/custom/stats-card';
import { initializeSampleData, getCurrentBarbershop, getAppointments, getClients } from '@/lib/storage';
import { calculateDashboardStats, formatCurrency, formatDate, formatTime } from '@/lib/utils-barber';
import { Appointment, Client, Barbershop } from '@/lib/types';
import { Button } from '@/components/ui/button';

export default function DashboardPage() {
  const router = useRouter();
  const [barbershop, setBarbershop] = useState<Barbershop | null>(null);
  const [stats, setStats] = useState({
    todayAppointments: 0,
    weekAppointments: 0,
    monthRevenue: 0,
    totalClients: 0,
    completionRate: 0,
  });
  const [todayAppointments, setTodayAppointments] = useState<(Appointment & { clientName: string })[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    initializeSampleData();
    const currentBarbershop = getCurrentBarbershop();
    
    if (!currentBarbershop) {
      router.push('/');
      return;
    }
    
    setBarbershop(currentBarbershop);
    
    const dashboardStats = calculateDashboardStats(currentBarbershop.id);
    setStats(dashboardStats);
    
    // Buscar agendamentos de hoje
    const today = new Date().toISOString().split('T')[0];
    const appointments = getAppointments(currentBarbershop.id)
      .filter(a => a.date === today && a.status !== 'cancelled')
      .sort((a, b) => a.time.localeCompare(b.time));
    
    const clients = getClients(currentBarbershop.id);
    
    const appointmentsWithClient = appointments.map(appointment => {
      const client = clients.find(c => c.id === appointment.clientId);
      return {
        ...appointment,
        clientName: client?.name || 'Cliente não encontrado',
      };
    });
    
    setTodayAppointments(appointmentsWithClient);
    setLoading(false);
  }, [router]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
        <Navbar />
        <div className="flex items-center justify-center h-[calc(100vh-4rem)]">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-500 mx-auto mb-4"></div>
            <p className="text-slate-600 dark:text-slate-400">Carregando...</p>
          </div>
        </div>
      </div>
    );
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'scheduled':
        return 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300';
      case 'confirmed':
        return 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300';
      case 'completed':
        return 'bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-300';
      default:
        return 'bg-slate-100 text-slate-700';
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'scheduled':
        return 'Agendado';
      case 'confirmed':
        return 'Confirmado';
      case 'completed':
        return 'Concluído';
      case 'cancelled':
        return 'Cancelado';
      case 'no-show':
        return 'Não compareceu';
      default:
        return status;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      <Navbar />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-2">
            Dashboard
          </h1>
          <p className="text-slate-600 dark:text-slate-400">
            Bem-vindo ao {barbershop?.name}
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatsCard
            title="Agendamentos Hoje"
            value={stats.todayAppointments}
            icon={Calendar}
            color="amber"
          />
          <StatsCard
            title="Agendamentos Semana"
            value={stats.weekAppointments}
            icon={Clock}
            color="blue"
          />
          <StatsCard
            title="Faturamento Mês"
            value={formatCurrency(stats.monthRevenue)}
            icon={DollarSign}
            color="green"
          />
          <StatsCard
            title="Total de Clientes"
            value={stats.totalClients}
            icon={Users}
            color="purple"
          />
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
          <Button
            onClick={() => router.push('/agendamentos')}
            className="h-auto py-6 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white shadow-lg"
          >
            <div className="flex items-center gap-3">
              <Calendar className="w-6 h-6" />
              <div className="text-left">
                <div className="font-bold text-lg">Novo Agendamento</div>
                <div className="text-sm opacity-90">Agendar novo serviço</div>
              </div>
            </div>
          </Button>
          
          <Button
            onClick={() => router.push('/clientes')}
            className="h-auto py-6 bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white shadow-lg"
          >
            <div className="flex items-center gap-3">
              <Users className="w-6 h-6" />
              <div className="text-left">
                <div className="font-bold text-lg">Gerenciar Clientes</div>
                <div className="text-sm opacity-90">Ver e cadastrar clientes</div>
              </div>
            </div>
          </Button>
        </div>

        {/* Today's Appointments */}
        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-6 border border-slate-200 dark:border-slate-700">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
              Agendamentos de Hoje
            </h2>
            <span className="text-sm text-slate-600 dark:text-slate-400">
              {formatDate(new Date().toISOString())}
            </span>
          </div>

          {todayAppointments.length === 0 ? (
            <div className="text-center py-12">
              <Calendar className="w-16 h-16 text-slate-300 dark:text-slate-600 mx-auto mb-4" />
              <p className="text-slate-600 dark:text-slate-400 text-lg">
                Nenhum agendamento para hoje
              </p>
              <Button
                onClick={() => router.push('/agendamentos')}
                className="mt-4 bg-amber-500 hover:bg-amber-600"
              >
                Criar Agendamento
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              {todayAppointments.map((appointment) => {
                const service = barbershop?.services.find(s => s.id === appointment.serviceId);
                
                return (
                  <div
                    key={appointment.id}
                    className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-700 rounded-xl hover:shadow-md transition-all"
                  >
                    <div className="flex items-center gap-4 flex-1">
                      <div className="flex items-center justify-center w-12 h-12 bg-gradient-to-br from-amber-500 to-orange-500 rounded-xl text-white font-bold">
                        {appointment.time}
                      </div>
                      
                      <div className="flex-1">
                        <h3 className="font-semibold text-slate-900 dark:text-white">
                          {appointment.clientName}
                        </h3>
                        <p className="text-sm text-slate-600 dark:text-slate-400">
                          {service?.name} • {formatCurrency(appointment.price)}
                        </p>
                      </div>
                    </div>
                    
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(appointment.status)}`}>
                      {getStatusLabel(appointment.status)}
                    </span>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
