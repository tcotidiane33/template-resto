import api from './api';

export interface Reservation {
  id: string;
  userId?: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  reservationDate: string;
  reservationTime: string;
  numberOfGuests: number;
  status: string;
  specialRequests?: string;
}

export interface CreateReservationDto {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  reservationDate: string;
  reservationTime: string;
  numberOfGuests: number;
  specialRequests?: string;
}

export interface AvailabilityResponse {
  available: boolean;
}

export const reservationsService = {
  create: async (data: CreateReservationDto): Promise<Reservation> => {
    const response = await api.post<Reservation>('/reservations', data);
    return response.data;
  },

  getAll: async (): Promise<Reservation[]> => {
    const response = await api.get<Reservation[]>('/reservations');
    return response.data;
  },

  getOne: async (id: string): Promise<Reservation> => {
    const response = await api.get<Reservation>(`/reservations/${id}`);
    return response.data;
  },

  checkAvailability: async (date: string, time: string): Promise<AvailabilityResponse> => {
    const response = await api.get<AvailabilityResponse>(
      `/reservations/availability?date=${date}&time=${time}`
    );
    return response.data;
  },

  cancel: async (id: string): Promise<Reservation> => {
    const response = await api.post<Reservation>(`/reservations/${id}/cancel`);
    return response.data;
  },
};

