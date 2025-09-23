import { z } from 'zod';

export const paginationSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  pageSize: z.coerce.number().int().min(1).max(100).default(20),
  sortBy: z.string().optional(),
  sortOrder: z.enum(['asc', 'desc']).optional(),
});

export const userCreateSchema = z.object({
  name: z.string().min(2).max(64),
  email: z.string().email(),
  password: z.string().min(8).max(64),
  role: z.enum(['admin', 'driver']),
});

export const driverProfileSchema = z.object({
  licenseNumber: z.string().min(5).max(32),
  phone: z.string().min(7).max(32),
  address: z.string().min(3).max(128),
  licenseExpiry: z.coerce.date(),
  avatarUrl: z.string().url().optional().nullable(),
});

export const vehicleCreateSchema = z.object({
  plateNumber: z.string().min(3).max(16),
  make: z.string().min(2).max(32),
  model: z.string().min(1).max(32),
  year: z.coerce.number().int().min(1980).max(new Date().getFullYear() + 1),
  status: z.enum(['available', 'in_service', 'assigned', 'inactive']),
  vin: z.string().optional().nullable(),
  lastServiceDate: z.coerce.date().optional().nullable(),
});

export const tripCreateSchema = z.object({
  origin: z.string().min(2).max(64),
  destination: z.string().min(2).max(64),
  scheduledAt: z.coerce.date(),
  driverId: z.string().uuid(),
  vehicleId: z.string().uuid(),
  notes: z.string().max(256).optional().nullable(),
});

export const tripStatusUpdateSchema = z.object({
  nextStatus: z.enum(['in_progress', 'completed', 'cancelled']),
});

export const profileUpdateSchema = driverProfileSchema.partial();

export const logQuerySchema = z.object({
  entityType: z.enum(['user', 'driverProfile', 'vehicle', 'trip']).optional(),
  userId: z.string().uuid().optional(),
  dateFrom: z.coerce.date().optional(),
  dateTo: z.coerce.date().optional(),
  page: z.coerce.number().int().min(1).default(1),
  pageSize: z.coerce.number().int().min(1).max(100).default(20),
});
