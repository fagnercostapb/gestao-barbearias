// Funções auxiliares para o sistema de barbearia

import { Appointment, Client, DashboardStats } from './types';
import { getAppointments, getClients } from './storage';

// Gerar ID único
export const generateId = (): string => {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};

// Formatar data
export const formatDate = (date: string): string => {
  return new Date(date).toLocaleDateString('pt-BR');
};

// Formatar hora
export const formatTime = (time: string): string => {
  return time;
};

// Formatar moeda
export const formatCurrency = (value: number): string => {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value);
};

// Formatar telefone
export const formatPhone = (phone: string): string => {
  const cleaned = phone.replace(/\D/g, '');
  const match = cleaned.match(/^(\d{2})(\d{5})(\d{4})$/);
  if (match) {
    return `(${match[1]}) ${match[2]}-${match[3]}`;
  }
  return phone;
};

// Calcular estatísticas do dashboard
export const calculateDashboardStats = (barbershopId: string): DashboardStats => {
  const appointments = getAppointments(barbershopId);
  const clients = getClients(barbershopId);
  
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  
  const todayAppointments = appointments.filter(a => {
    const appointmentDate = new Date(a.date);
    appointmentDate.setHours(0, 0, 0, 0);
    return appointmentDate.getTime() === today.getTime() && a.status !== 'cancelled';
  }).length;
  
  const weekStart = new Date(today);
  weekStart.setDate(today.getDate() - today.getDay());
  
  const weekAppointments = appointments.filter(a => {
    const appointmentDate = new Date(a.date);
    return appointmentDate >= weekStart && a.status !== 'cancelled';
  }).length;
  
  const monthStart = new Date(today.getFullYear(), today.getMonth(), 1);
  
  const monthRevenue = appointments
    .filter(a => {
      const appointmentDate = new Date(a.date);
      return appointmentDate >= monthStart && a.status === 'completed';
    })
    .reduce((sum, a) => sum + a.price, 0);
  
  const completedAppointments = appointments.filter(a => 
    a.status === 'completed' || a.status === 'no-show'
  ).length;
  
  const completionRate = completedAppointments > 0
    ? (appointments.filter(a => a.status === 'completed').length / completedAppointments) * 100
    : 0;
  
  return {
    todayAppointments,
    weekAppointments,
    monthRevenue,
    totalClients: clients.length,
    completionRate: Math.round(completionRate),
  };
};

// Verificar disponibilidade de horário
export const isTimeSlotAvailable = (
  barbershopId: string,
  date: string,
  time: string,
  duration: number,
  excludeAppointmentId?: string
): boolean => {
  const appointments = getAppointments(barbershopId).filter(
    a => a.date === date && a.status !== 'cancelled' && a.id !== excludeAppointmentId
  );
  
  const [hours, minutes] = time.split(':').map(Number);
  const slotStart = hours * 60 + minutes;
  const slotEnd = slotStart + duration;
  
  for (const appointment of appointments) {
    const [appHours, appMinutes] = appointment.time.split(':').map(Number);
    const appStart = appHours * 60 + appMinutes;
    const appEnd = appStart + duration; // Assumindo mesma duração
    
    // Verifica sobreposição
    if (
      (slotStart >= appStart && slotStart < appEnd) ||
      (slotEnd > appStart && slotEnd <= appEnd) ||
      (slotStart <= appStart && slotEnd >= appEnd)
    ) {
      return false;
    }
  }
  
  return true;
};

// Gerar horários disponíveis
export const generateTimeSlots = (
  startTime: string,
  endTime: string,
  interval: number = 30
): string[] => {
  const slots: string[] = [];
  const [startHour, startMinute] = startTime.split(':').map(Number);
  const [endHour, endMinute] = endTime.split(':').map(Number);
  
  let currentMinutes = startHour * 60 + startMinute;
  const endMinutes = endHour * 60 + endMinute;
  
  while (currentMinutes < endMinutes) {
    const hours = Math.floor(currentMinutes / 60);
    const minutes = currentMinutes % 60;
    slots.push(`${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`);
    currentMinutes += interval;
  }
  
  return slots;
};

// Enviar notificação (simulado)
export const sendNotification = async (
  type: 'whatsapp' | 'email',
  to: string,
  message: string
): Promise<boolean> => {
  // Simulação de envio
  console.log(`Enviando ${type} para ${to}: ${message}`);
  return new Promise(resolve => {
    setTimeout(() => resolve(true), 1000);
  });
};

// Atualizar estatísticas do cliente
export const updateClientStats = (clientId: string, appointmentPrice: number): void => {
  const { getClientById, saveClient } = require('./storage');
  const client = getClientById(clientId);
  
  if (client) {
    client.totalVisits += 1;
    client.totalSpent += appointmentPrice;
    client.lastVisit = new Date().toISOString();
    saveClient(client);
  }
};
