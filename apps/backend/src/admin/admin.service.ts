import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class AdminService {
  constructor(private prisma: PrismaService) {}

  async getDashboardStats() {
    const [
      totalUsers,
      totalDoctors,
      totalAppointments,
      totalReviews,
      pendingAppointments,
      completedAppointments,
    ] = await Promise.all([
      this.prisma.user.count(),
      this.prisma.doctor.count(),
      this.prisma.appointment.count(),
      this.prisma.review.count(),
      this.prisma.appointment.count({
        where: { status: 'PENDING' },
      }),
      this.prisma.appointment.count({
        where: { status: 'COMPLETED' },
      }),
    ]);

    return {
      totalUsers,
      totalDoctors,
      totalAppointments,
      totalReviews,
      pendingAppointments,
      completedAppointments,
    };
  }

  async getAppointmentsByStatus() {
    const result = await this.prisma.appointment.groupBy({
      by: ['status'],
      _count: {
        id: true,
      },
    });

    return result.map((item) => ({
      status: item.status,
      count: item._count.id,
    }));
  }

  async getTopRatedDoctors(limit: number = 10) {
    return this.prisma.doctor.findMany({
      where: {
        rating: {
          not: null,
        },
      },
      include: {
        user: {
          select: {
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
      orderBy: {
        rating: 'desc',
      },
      take: limit,
    });
  }

  async getRecentAppointments(limit: number = 20) {
    return this.prisma.appointment.findMany({
      include: {
        patient: {
          select: {
            firstName: true,
            lastName: true,
            email: true,
          },
        },
        doctor: {
          include: {
            user: {
              select: {
                firstName: true,
                lastName: true,
              },
            },
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
      take: limit,
    });
  }

  async getUsersGrowth() {
    const users = await this.prisma.user.findMany({
      select: {
        createdAt: true,
      },
      orderBy: {
        createdAt: 'asc',
      },
    });

    const groupedByMonth = users.reduce((acc, user) => {
      const month = user.createdAt.toISOString().substring(0, 7);
      acc[month] = (acc[month] || 0) + 1;
      return acc;
    }, {});

    return Object.entries(groupedByMonth).map(([month, count]) => ({
      month,
      count,
    }));
  }
}
