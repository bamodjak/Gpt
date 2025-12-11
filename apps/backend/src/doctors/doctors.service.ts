import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { RedisService } from '../redis/redis.service';
import { CreateDoctorDto } from './dto/create-doctor.dto';
import { UpdateDoctorDto } from './dto/update-doctor.dto';
import { SearchDoctorsDto } from './dto/search-doctors.dto';

@Injectable()
export class DoctorsService {
  constructor(
    private prisma: PrismaService,
    private redis: RedisService,
  ) {}

  async create(userId: string, createDoctorDto: CreateDoctorDto) {
    const doctor = await this.prisma.doctor.create({
      data: {
        userId,
        bio: createDoctorDto.bio,
        qualifications: createDoctorDto.qualifications,
        experience: createDoctorDto.experience,
        consultationFee: createDoctorDto.consultationFee,
        cityId: createDoctorDto.cityId,
      },
      include: {
        user: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            email: true,
            phone: true,
          },
        },
        city: true,
        specialties: {
          include: {
            specialty: true,
          },
        },
      },
    });

    if (createDoctorDto.specialtyIds?.length) {
      await this.prisma.doctorSpecialty.createMany({
        data: createDoctorDto.specialtyIds.map((specialtyId) => ({
          doctorId: doctor.id,
          specialtyId,
        })),
      });
    }

    return doctor;
  }

  async search(searchDto: SearchDoctorsDto) {
    const cacheKey = `doctors:search:${JSON.stringify(searchDto)}`;
    const cached = await this.redis.get(cacheKey);

    if (cached) {
      return JSON.parse(cached);
    }

    const where: any = {};

    if (searchDto.cityId) {
      where.cityId = searchDto.cityId;
    }

    if (searchDto.specialtyId) {
      where.specialties = {
        some: {
          specialtyId: searchDto.specialtyId,
        },
      };
    }

    if (searchDto.minRating) {
      where.rating = {
        gte: searchDto.minRating,
      };
    }

    const doctors = await this.prisma.doctor.findMany({
      where,
      include: {
        user: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            email: true,
            avatar: true,
          },
        },
        city: true,
        specialties: {
          include: {
            specialty: true,
          },
        },
      },
      skip: searchDto.skip || 0,
      take: searchDto.take || 10,
      orderBy: {
        rating: 'desc',
      },
    });

    await this.redis.set(cacheKey, JSON.stringify(doctors), 300);

    return doctors;
  }

  async findOne(id: string) {
    const doctor = await this.prisma.doctor.findUnique({
      where: { id },
      include: {
        user: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            email: true,
            phone: true,
            avatar: true,
          },
        },
        city: true,
        specialties: {
          include: {
            specialty: true,
          },
        },
        availabilities: {
          where: {
            isActive: true,
          },
        },
      },
    });

    if (!doctor) {
      throw new NotFoundException('Doctor not found');
    }

    return doctor;
  }

  async update(id: string, updateDoctorDto: UpdateDoctorDto) {
    const doctor = await this.prisma.doctor.update({
      where: { id },
      data: updateDoctorDto,
      include: {
        user: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            email: true,
          },
        },
        city: true,
        specialties: {
          include: {
            specialty: true,
          },
        },
      },
    });

    return doctor;
  }

  async remove(id: string) {
    await this.prisma.doctor.delete({
      where: { id },
    });

    return { message: 'Doctor profile deleted successfully' };
  }

  async getAvailability(doctorId: string) {
    return this.prisma.doctorAvailability.findMany({
      where: {
        doctorId,
        isActive: true,
      },
      orderBy: {
        dayOfWeek: 'asc',
      },
    });
  }
}
