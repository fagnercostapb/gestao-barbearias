// Utilitários para gerenciar Local Storage

import { Barbershop, Client, Appointment, Service } from './types';

const STORAGE_KEYS = {
  BARBERSHOPS: 'barbershops',
  CLIENTS: 'clients',
  APPOINTMENTS: 'appointments',
  CURRENT_BARBERSHOP: 'currentBarbershopId',
};

// Barbershops
export const saveBarbershop = (barbershop: Barbershop): void => {
  const barbershops = getBarbershops();
  const index = barbershops.findIndex(b => b.id === barbershop.id);
  
  if (index >= 0) {
    barbershops[index] = barbershop;
  } else {
    barbershops.push(barbershop);
  }
  
  localStorage.setItem(STORAGE_KEYS.BARBERSHOPS, JSON.stringify(barbershops));
};

export const getBarbershops = (): Barbershop[] => {
  if (typeof window === 'undefined') return [];
  const data = localStorage.getItem(STORAGE_KEYS.BARBERSHOPS);
  return data ? JSON.parse(data) : [];
};

export const getBarbershopById = (id: string): Barbershop | null => {
  const barbershops = getBarbershops();
  return barbershops.find(b => b.id === id) || null;
};

export const setCurrentBarbershop = (id: string): void => {
  localStorage.setItem(STORAGE_KEYS.CURRENT_BARBERSHOP, id);
};

export const getCurrentBarbershop = (): Barbershop | null => {
  if (typeof window === 'undefined') return null;
  const id = localStorage.getItem(STORAGE_KEYS.CURRENT_BARBERSHOP);
  return id ? getBarbershopById(id) : null;
};

// Clients
export const saveClient = (client: Client): void => {
  const clients = getClients();
  const index = clients.findIndex(c => c.id === client.id);
  
  if (index >= 0) {
    clients[index] = client;
  } else {
    clients.push(client);
  }
  
  localStorage.setItem(STORAGE_KEYS.CLIENTS, JSON.stringify(clients));
};

export const getClients = (barbershopId?: string): Client[] => {
  if (typeof window === 'undefined') return [];
  const data = localStorage.getItem(STORAGE_KEYS.CLIENTS);
  const clients: Client[] = data ? JSON.parse(data) : [];
  
  if (barbershopId) {
    return clients.filter(c => c.barbershopId === barbershopId);
  }
  
  return clients;
};

export const getClientById = (id: string): Client | null => {
  const clients = getClients();
  return clients.find(c => c.id === id) || null;
};

export const deleteClient = (id: string): void => {
  const clients = getClients();
  const filtered = clients.filter(c => c.id !== id);
  localStorage.setItem(STORAGE_KEYS.CLIENTS, JSON.stringify(filtered));
};

// Appointments
export const saveAppointment = (appointment: Appointment): void => {
  const appointments = getAppointments();
  const index = appointments.findIndex(a => a.id === appointment.id);
  
  if (index >= 0) {
    appointments[index] = appointment;
  } else {
    appointments.push(appointment);
  }
  
  localStorage.setItem(STORAGE_KEYS.APPOINTMENTS, JSON.stringify(appointments));
};

export const getAppointments = (barbershopId?: string): Appointment[] => {
  if (typeof window === 'undefined') return [];
  const data = localStorage.getItem(STORAGE_KEYS.APPOINTMENTS);
  const appointments: Appointment[] = data ? JSON.parse(data) : [];
  
  if (barbershopId) {
    return appointments.filter(a => a.barbershopId === barbershopId);
  }
  
  return appointments;
};

export const getAppointmentById = (id: string): Appointment | null => {
  const appointments = getAppointments();
  return appointments.find(a => a.id === id) || null;
};

export const deleteAppointment = (id: string): void => {
  const appointments = getAppointments();
  const filtered = appointments.filter(a => a.id !== id);
  localStorage.setItem(STORAGE_KEYS.APPOINTMENTS, JSON.stringify(filtered));
};

// Inicializar dados de exemplo
export const initializeSampleData = (): void => {
  const barbershops = getBarbershops();
  
  if (barbershops.length === 0) {
    const sampleBarbershop: Barbershop = {
      id: 'barber-1',
      name: 'Barbearia Elegance',
      primaryColor: '#D4AF37',
      secondaryColor: '#1A1A1A',
      cnpj: '12.345.678/0001-90',
      phone: '(11) 98765-4321',
      email: 'contato@elegance.com.br',
      address: 'Rua das Flores, 123 - São Paulo, SP',
      workingHours: {
        start: '09:00',
        end: '19:00',
        daysOfWeek: [1, 2, 3, 4, 5, 6], // Segunda a sábado
      },
      services: [
        {
          id: 'service-1',
          name: 'Corte Tradicional',
          description: 'Corte clássico com acabamento',
          duration: 30,
          price: 45,
          active: true,
        },
        {
          id: 'service-2',
          name: 'Barba Completa',
          description: 'Barba com navalha e toalha quente',
          duration: 45,
          price: 40,
          active: true,
        },
        {
          id: 'service-3',
          name: 'Corte + Barba',
          description: 'Combo completo',
          duration: 60,
          price: 75,
          active: true,
        },
      ],
      createdAt: new Date().toISOString(),
    };
    
    saveBarbershop(sampleBarbershop);
    setCurrentBarbershop(sampleBarbershop.id);
  }
};
