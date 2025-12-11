import { Test, TestingModule } from '@nestjs/testing';
import { ConflictException, NotFoundException } from '@nestjs/common';
import { AppointmentsService } from './appointments.service';
import { PrismaService } from '../prisma/prisma.service';
import { NotificationsService } from '../notifications/notifications.service';

describe('AppointmentsService', () => {
  let service: AppointmentsService;
  let prismaService: any;

  const mockPrismaService = {
    appointment: {
      findFirst: jest.fn(),
      findUnique: jest.fn(),
      findMany: jest.fn(),
      create: jest.fn(),
      update: jest.fn(),
    },
    doctor: {
      findUnique: jest.fn(),
    },
    $transaction: jest.fn((callback) => callback(mockPrismaService)),
  };

  const mockNotificationsService = {
    sendAppointmentCreated: jest.fn(),
    sendAppointmentConfirmed: jest.fn(),
    sendAppointmentRejected: jest.fn(),
    sendAppointmentCancelled: jest.fn(),
    sendAppointmentCompleted: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AppointmentsService,
        { provide: PrismaService, useValue: mockPrismaService },
        { provide: NotificationsService, useValue: mockNotificationsService },
      ],
    }).compile();

    service = module.get<AppointmentsService>(AppointmentsService);
    prismaService = module.get<PrismaService>(PrismaService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('create', () => {
    it('should create appointment successfully', async () => {
      const createDto = {
        doctorId: 'doctor-1',
        scheduledAt: new Date(),
        reasonForVisit: 'Checkup',
      };

      mockPrismaService.appointment.findFirst.mockResolvedValue(null);
      mockPrismaService.appointment.create.mockResolvedValue({
        id: '1',
        ...createDto,
        patient: { firstName: 'John', lastName: 'Doe', email: 'john@example.com' },
        doctor: { user: { firstName: 'Dr', lastName: 'Smith' } },
      });

      const result = await service.create('patient-1', createDto as any);

      expect(result).toHaveProperty('id');
      expect(mockNotificationsService.sendAppointmentCreated).toHaveBeenCalled();
    });

    it('should throw ConflictException for double booking', async () => {
      const createDto = {
        doctorId: 'doctor-1',
        scheduledAt: new Date(),
        reasonForVisit: 'Checkup',
      };

      mockPrismaService.appointment.findFirst.mockResolvedValue({
        id: 'existing',
        status: 'CONFIRMED',
      });

      await expect(service.create('patient-1', createDto as any)).rejects.toThrow(ConflictException);
    });
  });

  describe('confirm', () => {
    it('should confirm appointment', async () => {
      const appointment = {
        id: '1',
        status: 'CONFIRMED',
        patient: { email: 'patient@example.com' },
      };

      mockPrismaService.appointment.update.mockResolvedValue(appointment);

      const result = await service.confirm('1');

      expect(result.status).toBe('CONFIRMED');
      expect(mockNotificationsService.sendAppointmentConfirmed).toHaveBeenCalled();
    });
  });

  describe('cancel', () => {
    it('should cancel appointment', async () => {
      const appointment = {
        id: '1',
        status: 'PENDING',
      };

      mockPrismaService.appointment.findUnique.mockResolvedValue(appointment);
      mockPrismaService.appointment.update.mockResolvedValue({
        ...appointment,
        status: 'CANCELLED',
        patient: { email: 'patient@example.com' },
        doctor: { user: { email: 'doctor@example.com' } },
      });

      const result = await service.cancel('1', 'Changed plans');

      expect(result.status).toBe('CANCELLED');
      expect(mockNotificationsService.sendAppointmentCancelled).toHaveBeenCalled();
    });

    it('should throw NotFoundException if appointment not found', async () => {
      mockPrismaService.appointment.findUnique.mockResolvedValue(null);

      await expect(service.cancel('1')).rejects.toThrow(NotFoundException);
    });
  });
});
