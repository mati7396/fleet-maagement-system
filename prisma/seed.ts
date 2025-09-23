import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  // Demo admin
  // Demo admin
  const admin = await prisma.user.upsert({
    where: { email: 'admin@fleetpro.com' },
    update: {},
    create: {
      name: 'Demo Admin',
      email: 'admin@fleetpro.com',
      passwordHash: await bcrypt.hash('admin123', 10),
      role: 'admin',
    },
  });

  // Demo driver
  // Demo driver
  const driver = await prisma.user.upsert({
    where: { email: 'driver@fleetpro.com' },
    update: {},
    create: {
      name: 'Demo Driver',
      email: 'driver@fleetpro.com',
      passwordHash: await bcrypt.hash('driver123', 10),
      role: 'driver',
      driverProfile: {
        create: {
          licenseNumber: 'D1234567',
          phone: '+1234567890',
          address: '123 Main St',
          licenseExpiry: new Date('2027-12-31'),
        },
      },
    },
    include: { driverProfile: true },
  });

  // Vehicles
  await prisma.vehicle.createMany({
    data: [
      {
        plateNumber: 'XYZ-1234',
        make: 'Ford',
        model: 'Transit 2023',
        year: 2023,
        status: 'available',
      },
      {
        plateNumber: 'ABC-5678',
        make: 'Mercedes',
        model: 'Sprinter',
        year: 2022,
        status: 'in_service',
      },
      {
        plateNumber: 'HIJ-9012',
        make: 'Toyota',
        model: 'Hiace',
        year: 2021,
        status: 'inactive',
      },
    ],
    skipDuplicates: true,
  });

  // Assign one vehicle to driver
  // Assign vehicle to driver
  const vehicle = await prisma.vehicle.findFirst({ where: { status: 'available' } });
  if (vehicle) {
    await prisma.vehicle.update({
      where: { id: vehicle.id },
      data: { assignedDriverId: driver.id, status: 'assigned' },
    });
  }

  // Trips (mixed statuses)
  // Trips
  await prisma.trip.createMany({
    data: [
      {
        origin: 'Warehouse A',
        destination: 'Client HQ',
        scheduledAt: new Date(),
        status: 'scheduled',
        driverId: driver.id,
        vehicleId: vehicle?.id || '',
      },
      {
        origin: 'Depot B',
        destination: 'Warehouse A',
        scheduledAt: new Date(Date.now() - 86400000 * 2),
        startedAt: new Date(Date.now() - 86400000 * 2 + 3600000),
        completedAt: new Date(Date.now() - 86400000 * 2 + 7200000),
        status: 'completed',
        driverId: driver.id,
        vehicleId: vehicle?.id || '',
      },
    ],
    skipDuplicates: true,
  });

  // Sample logs
  // Sample logs
  await prisma.activityLog.createMany({
    data: [
      {
        userId: admin.id,
        action: 'CREATE_USER',
        entityType: 'user',
        entityId: driver.id,
        metadata: { name: 'Demo Driver' },
      },
      {
        userId: admin.id,
        action: 'CREATE_VEHICLE',
        entityType: 'vehicle',
        entityId: vehicle?.id || '',
        metadata: { plateNumber: vehicle?.plateNumber },
      },
      {
        userId: driver.id,
        action: 'CREATE_TRIP',
        entityType: 'trip',
        entityId: '',
        metadata: {},
      },
    ],
    skipDuplicates: true,
  });
}

main().catch(e => { console.error(e); process.exit(1); }).finally(() => prisma.$disconnect());
