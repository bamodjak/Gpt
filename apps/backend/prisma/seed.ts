import { PrismaClient, UserRole } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');

  const hashedPassword = await bcrypt.hash('password123', 10);

  const cities = await Promise.all([
    prisma.city.upsert({
      where: { name: 'New York' },
      update: {},
      create: { name: 'New York', state: 'NY', country: 'USA' },
    }),
    prisma.city.upsert({
      where: { name: 'Los Angeles' },
      update: {},
      create: { name: 'Los Angeles', state: 'CA', country: 'USA' },
    }),
    prisma.city.upsert({
      where: { name: 'Chicago' },
      update: {},
      create: { name: 'Chicago', state: 'IL', country: 'USA' },
    }),
  ]);

  const specialties = await Promise.all([
    prisma.specialty.upsert({
      where: { name: 'Cardiology' },
      update: {},
      create: { name: 'Cardiology' },
    }),
    prisma.specialty.upsert({
      where: { name: 'Dermatology' },
      update: {},
      create: { name: 'Dermatology' },
    }),
    prisma.specialty.upsert({
      where: { name: 'Pediatrics' },
      update: {},
      create: { name: 'Pediatrics' },
    }),
    prisma.specialty.upsert({
      where: { name: 'Orthopedics' },
      update: {},
      create: { name: 'Orthopedics' },
    }),
  ]);

  const adminUser = await prisma.user.upsert({
    where: { email: 'admin@example.com' },
    update: {},
    create: {
      email: 'admin@example.com',
      phone: '+1234567890',
      password: hashedPassword,
      firstName: 'Admin',
      lastName: 'User',
      role: UserRole.ADMIN,
      isVerified: true,
    },
  });

  const doctorUser = await prisma.user.upsert({
    where: { email: 'doctor@example.com' },
    update: {},
    create: {
      email: 'doctor@example.com',
      phone: '+1234567891',
      password: hashedPassword,
      firstName: 'John',
      lastName: 'Smith',
      role: UserRole.DOCTOR,
      isVerified: true,
    },
  });

  const doctor = await prisma.doctor.upsert({
    where: { userId: doctorUser.id },
    update: {},
    create: {
      userId: doctorUser.id,
      bio: 'Experienced cardiologist with 10+ years of practice',
      qualifications: 'MD, FACC',
      experience: 10,
      consultationFee: 150.0,
      cityId: cities[0].id,
    },
  });

  await prisma.doctorSpecialty.upsert({
    where: {
      doctorId_specialtyId: {
        doctorId: doctor.id,
        specialtyId: specialties[0].id,
      },
    },
    update: {},
    create: {
      doctorId: doctor.id,
      specialtyId: specialties[0].id,
    },
  });

  await prisma.doctorAvailability.createMany({
    data: [
      {
        doctorId: doctor.id,
        dayOfWeek: 1,
        startTime: '09:00',
        endTime: '17:00',
      },
      {
        doctorId: doctor.id,
        dayOfWeek: 2,
        startTime: '09:00',
        endTime: '17:00',
      },
      {
        doctorId: doctor.id,
        dayOfWeek: 3,
        startTime: '09:00',
        endTime: '17:00',
      },
      {
        doctorId: doctor.id,
        dayOfWeek: 4,
        startTime: '09:00',
        endTime: '17:00',
      },
      {
        doctorId: doctor.id,
        dayOfWeek: 5,
        startTime: '09:00',
        endTime: '17:00',
      },
    ],
    skipDuplicates: true,
  });

  const patientUser = await prisma.user.upsert({
    where: { email: 'patient@example.com' },
    update: {},
    create: {
      email: 'patient@example.com',
      phone: '+1234567892',
      password: hashedPassword,
      firstName: 'Jane',
      lastName: 'Doe',
      role: UserRole.PATIENT,
      isVerified: true,
    },
  });

  console.log('Database seeded successfully!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
