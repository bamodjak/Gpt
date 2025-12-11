import { Test, TestingModule } from '@nestjs/testing';
import { NotFoundException } from '@nestjs/common';
import { DoctorsService } from './doctors.service';
import { PrismaService } from '../prisma/prisma.service';
import { RedisService } from '../redis/redis.service';

describe('DoctorsService', () => {
  let service: DoctorsService;
  let redisService: RedisService;

  const mockPrismaService = {
    doctor: {
      create: jest.fn(),
      findMany: jest.fn(),
      findUnique: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
    },
    doctorSpecialty: {
      createMany: jest.fn(),
    },
    doctorAvailability: {
      findMany: jest.fn(),
    },
  };

  const mockRedisService = {
    get: jest.fn(),
    set: jest.fn(),
    del: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        DoctorsService,
        { provide: PrismaService, useValue: mockPrismaService },
        { provide: RedisService, useValue: mockRedisService },
      ],
    }).compile();

    service = module.get<DoctorsService>(DoctorsService);
    redisService = module.get<RedisService>(RedisService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('search', () => {
    it('should return cached results if available', async () => {
      const searchDto = { cityId: 'city-1' };
      const cachedDoctors = [{ id: '1', name: 'Dr. Smith' }];

      mockRedisService.get.mockResolvedValue(JSON.stringify(cachedDoctors));

      const result = await service.search(searchDto);

      expect(result).toEqual(cachedDoctors);
      expect(mockRedisService.get).toHaveBeenCalled();
      expect(mockPrismaService.doctor.findMany).not.toHaveBeenCalled();
    });

    it('should fetch from database and cache if not cached', async () => {
      const searchDto = { cityId: 'city-1', specialtyId: 'spec-1' };
      const doctors = [
        {
          id: '1',
          user: { firstName: 'John', lastName: 'Doe' },
          city: { name: 'New York' },
        },
      ];

      mockRedisService.get.mockResolvedValue(null);
      mockPrismaService.doctor.findMany.mockResolvedValue(doctors);
      mockRedisService.set.mockResolvedValue(undefined);

      const result = await service.search(searchDto);

      expect(result).toEqual(doctors);
      expect(mockPrismaService.doctor.findMany).toHaveBeenCalled();
      expect(mockRedisService.set).toHaveBeenCalledWith(
        expect.any(String),
        JSON.stringify(doctors),
        300,
      );
    });

    it('should apply filters correctly', async () => {
      const searchDto = {
        cityId: 'city-1',
        specialtyId: 'spec-1',
        minRating: 4.0,
        skip: 10,
        take: 5,
      };

      mockRedisService.get.mockResolvedValue(null);
      mockPrismaService.doctor.findMany.mockResolvedValue([]);
      mockRedisService.set.mockResolvedValue(undefined);

      await service.search(searchDto);

      expect(mockPrismaService.doctor.findMany).toHaveBeenCalledWith(
        expect.objectContaining({
          where: {
            cityId: 'city-1',
            specialties: {
              some: {
                specialtyId: 'spec-1',
              },
            },
            rating: {
              gte: 4.0,
            },
          },
          skip: 10,
          take: 5,
        }),
      );
    });
  });

  describe('findOne', () => {
    it('should return doctor if found', async () => {
      const doctor = {
        id: '1',
        user: { firstName: 'John', lastName: 'Doe' },
        city: { name: 'New York' },
        specialties: [],
        availabilities: [],
      };

      mockPrismaService.doctor.findUnique.mockResolvedValue(doctor);

      const result = await service.findOne('1');

      expect(result).toEqual(doctor);
      expect(mockPrismaService.doctor.findUnique).toHaveBeenCalledWith(
        expect.objectContaining({
          where: { id: '1' },
        }),
      );
    });

    it('should throw NotFoundException if doctor not found', async () => {
      mockPrismaService.doctor.findUnique.mockResolvedValue(null);

      await expect(service.findOne('non-existent')).rejects.toThrow(NotFoundException);
    });
  });

  describe('update', () => {
    it('should update doctor successfully', async () => {
      const updateDto = {
        bio: 'Updated bio',
        consultationFee: 200,
      };

      const updatedDoctor = {
        id: '1',
        ...updateDto,
        user: {},
        city: {},
        specialties: [],
      };

      mockPrismaService.doctor.update.mockResolvedValue(updatedDoctor);

      const result = await service.update('1', updateDto);

      expect(result).toEqual(updatedDoctor);
      expect(mockPrismaService.doctor.update).toHaveBeenCalledWith({
        where: { id: '1' },
        data: updateDto,
        include: expect.any(Object),
      });
    });
  });

  describe('getAvailability', () => {
    it('should return doctor availability', async () => {
      const availability = [
        { dayOfWeek: 1, startTime: '09:00', endTime: '17:00' },
        { dayOfWeek: 2, startTime: '09:00', endTime: '17:00' },
      ];

      mockPrismaService.doctorAvailability.findMany.mockResolvedValue(availability);

      const result = await service.getAvailability('doctor-1');

      expect(result).toEqual(availability);
      expect(mockPrismaService.doctorAvailability.findMany).toHaveBeenCalledWith({
        where: {
          doctorId: 'doctor-1',
          isActive: true,
        },
        orderBy: {
          dayOfWeek: 'asc',
        },
      });
    });
  });
});
