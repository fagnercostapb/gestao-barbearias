// Types para o sistema de gestão de barbearias

export interface Barbershop {
  id: string;
  name: string;
  logo?: string;
  primaryColor: string;
  secondaryColor: string;
  cnpj: string;
  phone: string;
  email: string;
  address: string;
  workingHours: {
    start: string;
    end: string;
    daysOfWeek: number[]; // 0-6 (domingo-sábado)
  };
  services: Service[];
  createdAt: string;
}

export interface Service {
  id: string;
  name: string;
  description: string;
  duration: number; // em minutos
  price: number;
  active: boolean;
}

export interface Client {
  id: string;
  barbershopId: string;
  name: string;
  phone: string;
  email?: string;
  birthDate?: string;
  notes?: string;
  createdAt: string;
  lastVisit?: string;
  totalVisits: number;
  totalSpent: number;
}

export interface Appointment {
  id: string;
  barbershopId: string;
  clientId: string;
  serviceId: string;
  date: string;
  time: string;
  status: 'scheduled' | 'confirmed' | 'completed' | 'cancelled' | 'no-show';
  notes?: string;
  price: number;
  notificationSent: boolean;
  createdAt: string;
}

export interface DashboardStats {
  todayAppointments: number;
  weekAppointments: number;
  monthRevenue: number;
  totalClients: number;
  completionRate: number;
}
