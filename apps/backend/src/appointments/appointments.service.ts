import { Injectable, NotFoundException, BadRequestException, ConflictException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { NotificationsService } from '../notifications/notifications.service';
import { CreateAppointmentDto } from './dto/create-appointment.dto';
import { UpdateAppointmentDto } from './dto/update-appointment.dto';
import { AppointmentStatus } from '@prisma/client';

@Injectable()
export class AppointmentsService {
  constructor(
    private prisma: PrismaService,
    private notificationsService: NotificationsService,
  ) {}

  async create(patientId: string, createAppointmentDto: CreateAppointmentDto) {
    return this.prisma.$transaction(async (tx) => {
      const existingAppointment = await tx.appointment.findFirst({
        where: {
          doctorId: createAppointmentDto.doctorId,
          scheduledAt: createAppointmentDto.scheduledAt,
          status: {
            in: [AppointmentStatus.PENDING, AppointmentStatus.CONFIRMED],
          },
        },
      });

      if (existingAppointment) {
        throw new ConflictException('This time slot is already booked');
      }

      const appointment = await tx.appointment.create({
        data: {
          patientId,
          doctorId: createAppointmentDto.doctorId,
          scheduledAt: createAppointmentDto.scheduledAt,
          reasonForVisit: createAppointmentDto.reasonForVisit,
          notes: createAppointmentDto.notes,
        },
        include: {
          patient: {
            select: {
              id: true,
              firstName: true,
              lastName: true,
              email: true,
              phone: true,
            },
          },
          doctor: {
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
            },
          },
        },
      });

      await this.notificationsService.sendAppointmentCreated(appointment);

      return appointment;
    });
  }

  async findAll(userId: string, role: string, status?: AppointmentStatus) {
    const where: any = {};

    if (role === 'PATIENT') {
      where.patientId = userId;
    } else if (role === 'DOCTOR') {
      const doctor = await this.prisma.doctor.findUnique({
        where: { userId },
      });
      if (doctor) {
        where.doctorId = doctor.id;
      }
    }

    if (status) {
      where.status = status;
    }

    return this.prisma.appointment.findMany({
      where,
      include: {
        patient: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            email: true,
            phone: true,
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
      orderBy: {
        scheduledAt: 'desc',
      },
    });
  }

  async findOne(id: string) {
    const appointment = await this.prisma.appointment.findUnique({
      where: { id },
      include: {
        patient: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            email: true,
            phone: true,
          },
        },
        doctor: {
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
        },
      },
    });

    if (!appointment) {
      throw new NotFoundException('Appointment not found');
    }

    return appointment;
  }

  async confirm(id: string) {
    const appointment = await this.prisma.appointment.update({
      where: { id },
      data: { status: AppointmentStatus.CONFIRMED },
      include: {
        patient: {
          select: {
            email: true,
            phone: true,
          },
        },
      },
    });

    await this.notificationsService.sendAppointmentConfirmed(appointment);

    return appointment;
  }

  async reject(id: string) {
    const appointment = await this.prisma.appointment.update({
      where: { id },
      data: { status: AppointmentStatus.REJECTED },
      include: {
        patient: {
          select: {
            email: true,
            phone: true,
          },
        },
      },
    });

    await this.notificationsService.sendAppointmentRejected(appointment);

    return appointment;
  }

  async cancel(id: string, cancelReason?: string) {
    const appointment = await this.prisma.appointment.findUnique({
      where: { id },
    });

    if (!appointment) {
      throw new NotFoundException('Appointment not found');
    }

    if (appointment.status === AppointmentStatus.COMPLETED) {
      throw new BadRequestException('Cannot cancel a completed appointment');
    }

    const updated = await this.prisma.appointment.update({
      where: { id },
      data: {
        status: AppointmentStatus.CANCELLED,
        cancelReason,
      },
      include: {
        patient: {
          select: {
            email: true,
            phone: true,
          },
        },
        doctor: {
          include: {
            user: {
              select: {
                email: true,
                phone: true,
              },
            },
          },
        },
      },
    });

    await this.notificationsService.sendAppointmentCancelled(updated);

    return updated;
  }

  async complete(id: string) {
    const appointment = await this.prisma.appointment.update({
      where: { id },
      data: { status: AppointmentStatus.COMPLETED },
      include: {
        patient: {
          select: {
            email: true,
            phone: true,
          },
        },
      },
    });

    await this.notificationsService.sendAppointmentCompleted(appointment);

    return appointment;
  }

  async update(id: string, updateAppointmentDto: UpdateAppointmentDto) {
    return this.prisma.appointment.update({
      where: { id },
      data: updateAppointmentDto,
    });
  }
}
