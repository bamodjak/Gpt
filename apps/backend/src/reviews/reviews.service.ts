import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateReviewDto } from './dto/create-review.dto';
import { UpdateReviewDto } from './dto/update-review.dto';

@Injectable()
export class ReviewsService {
  constructor(private prisma: PrismaService) {}

  async create(patientId: string, createReviewDto: CreateReviewDto) {
    const completedAppointment = await this.prisma.appointment.findFirst({
      where: {
        patientId,
        doctorId: createReviewDto.doctorId,
        status: 'COMPLETED',
      },
    });

    if (!completedAppointment) {
      throw new BadRequestException('You can only review doctors you have had completed appointments with');
    }

    const existingReview = await this.prisma.review.findFirst({
      where: {
        patientId,
        doctorId: createReviewDto.doctorId,
      },
    });

    if (existingReview) {
      throw new BadRequestException('You have already reviewed this doctor');
    }

    const review = await this.prisma.$transaction(async (tx) => {
      const newReview = await tx.review.create({
        data: {
          patientId,
          doctorId: createReviewDto.doctorId,
          rating: createReviewDto.rating,
          comment: createReviewDto.comment,
          isAnonymous: createReviewDto.isAnonymous || false,
        },
      });

      const stats = await tx.review.aggregate({
        where: {
          doctorId: createReviewDto.doctorId,
        },
        _avg: {
          rating: true,
        },
        _count: {
          id: true,
        },
      });

      await tx.doctor.update({
        where: { id: createReviewDto.doctorId },
        data: {
          rating: stats._avg.rating,
          totalReviews: stats._count.id,
        },
      });

      return newReview;
    });

    return review;
  }

  async findByDoctor(doctorId: string) {
    return this.prisma.review.findMany({
      where: { doctorId },
      include: {
        patient: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  async findOne(id: string) {
    const review = await this.prisma.review.findUnique({
      where: { id },
      include: {
        patient: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
          },
        },
        doctor: {
          include: {
            user: {
              select: {
                id: true,
                firstName: true,
                lastName: true,
              },
            },
          },
        },
      },
    });

    if (!review) {
      throw new NotFoundException('Review not found');
    }

    return review;
  }

  async update(id: string, patientId: string, updateReviewDto: UpdateReviewDto) {
    const review = await this.prisma.review.findUnique({
      where: { id },
    });

    if (!review) {
      throw new NotFoundException('Review not found');
    }

    if (review.patientId !== patientId) {
      throw new BadRequestException('You can only update your own reviews');
    }

    return this.prisma.$transaction(async (tx) => {
      const updated = await tx.review.update({
        where: { id },
        data: updateReviewDto,
      });

      const stats = await tx.review.aggregate({
        where: {
          doctorId: review.doctorId,
        },
        _avg: {
          rating: true,
        },
        _count: {
          id: true,
        },
      });

      await tx.doctor.update({
        where: { id: review.doctorId },
        data: {
          rating: stats._avg.rating,
          totalReviews: stats._count.id,
        },
      });

      return updated;
    });
  }

  async remove(id: string, patientId: string) {
    const review = await this.prisma.review.findUnique({
      where: { id },
    });

    if (!review) {
      throw new NotFoundException('Review not found');
    }

    if (review.patientId !== patientId) {
      throw new BadRequestException('You can only delete your own reviews');
    }

    await this.prisma.$transaction(async (tx) => {
      await tx.review.delete({
        where: { id },
      });

      const stats = await tx.review.aggregate({
        where: {
          doctorId: review.doctorId,
        },
        _avg: {
          rating: true,
        },
        _count: {
          id: true,
        },
      });

      await tx.doctor.update({
        where: { id: review.doctorId },
        data: {
          rating: stats._avg.rating || null,
          totalReviews: stats._count.id,
        },
      });
    });

    return { message: 'Review deleted successfully' };
  }
}
