import { Test, TestingModule } from '@nestjs/testing';
import { BadRequestException, NotFoundException } from '@nestjs/common';
import { ReviewsService } from './reviews.service';
import { PrismaService } from '../prisma/prisma.service';

describe('ReviewsService', () => {
  let service: ReviewsService;

  const mockPrismaService = {
    appointment: {
      findFirst: jest.fn(),
    },
    review: {
      findFirst: jest.fn(),
      findUnique: jest.fn(),
      findMany: jest.fn(),
      create: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
      aggregate: jest.fn(),
    },
    doctor: {
      update: jest.fn(),
    },
    $transaction: jest.fn((callback) => callback(mockPrismaService)),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ReviewsService,
        { provide: PrismaService, useValue: mockPrismaService },
      ],
    }).compile();

    service = module.get<ReviewsService>(ReviewsService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('create', () => {
    it('should create review successfully', async () => {
      const createDto = {
        doctorId: 'doctor-1',
        rating: 5,
        comment: 'Great doctor!',
        isAnonymous: false,
      };

      mockPrismaService.appointment.findFirst.mockResolvedValue({
        id: '1',
        status: 'COMPLETED',
      });
      mockPrismaService.review.findFirst.mockResolvedValue(null);
      mockPrismaService.review.create.mockResolvedValue({
        id: '1',
        ...createDto,
      });
      mockPrismaService.review.aggregate.mockResolvedValue({
        _avg: { rating: 4.5 },
        _count: { id: 10 },
      });
      mockPrismaService.doctor.update.mockResolvedValue({});

      const result = await service.create('patient-1', createDto);

      expect(result).toHaveProperty('id');
      expect(mockPrismaService.doctor.update).toHaveBeenCalled();
    });

    it('should throw BadRequestException if no completed appointment', async () => {
      mockPrismaService.appointment.findFirst.mockResolvedValue(null);

      await expect(
        service.create('patient-1', { doctorId: 'doctor-1', rating: 5 } as any),
      ).rejects.toThrow(BadRequestException);
    });

    it('should throw BadRequestException if review already exists', async () => {
      mockPrismaService.appointment.findFirst.mockResolvedValue({
        id: '1',
        status: 'COMPLETED',
      });
      mockPrismaService.review.findFirst.mockResolvedValue({
        id: 'existing',
      });

      await expect(
        service.create('patient-1', { doctorId: 'doctor-1', rating: 5 } as any),
      ).rejects.toThrow(BadRequestException);
    });
  });

  describe('update', () => {
    it('should update review successfully', async () => {
      const updateDto = {
        rating: 4,
        comment: 'Updated comment',
      };

      mockPrismaService.review.findUnique.mockResolvedValue({
        id: '1',
        patientId: 'patient-1',
        doctorId: 'doctor-1',
      });
      mockPrismaService.review.update.mockResolvedValue({
        id: '1',
        ...updateDto,
      });
      mockPrismaService.review.aggregate.mockResolvedValue({
        _avg: { rating: 4.0 },
        _count: { id: 10 },
      });
      mockPrismaService.doctor.update.mockResolvedValue({});

      const result = await service.update('1', 'patient-1', updateDto);

      expect(result).toHaveProperty('id');
      expect(mockPrismaService.doctor.update).toHaveBeenCalled();
    });

    it('should throw NotFoundException if review not found', async () => {
      mockPrismaService.review.findUnique.mockResolvedValue(null);

      await expect(
        service.update('1', 'patient-1', { rating: 5 }),
      ).rejects.toThrow(NotFoundException);
    });
  });

  describe('remove', () => {
    it('should delete review successfully', async () => {
      mockPrismaService.review.findUnique.mockResolvedValue({
        id: '1',
        patientId: 'patient-1',
        doctorId: 'doctor-1',
      });
      mockPrismaService.review.delete.mockResolvedValue({});
      mockPrismaService.review.aggregate.mockResolvedValue({
        _avg: { rating: 4.0 },
        _count: { id: 9 },
      });
      mockPrismaService.doctor.update.mockResolvedValue({});

      const result = await service.remove('1', 'patient-1');

      expect(result).toHaveProperty('message');
      expect(mockPrismaService.review.delete).toHaveBeenCalled();
    });
  });
});
