import { Controller, Get, Query, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { AdminService } from './admin.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { UserRole } from '@prisma/client';

@ApiTags('admin')
@Controller('admin')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(UserRole.ADMIN)
@ApiBearerAuth()
export class AdminController {
  constructor(private adminService: AdminService) {}

  @Get('dashboard')
  @ApiOperation({ summary: 'Get dashboard statistics' })
  getDashboardStats() {
    return this.adminService.getDashboardStats();
  }

  @Get('appointments/by-status')
  @ApiOperation({ summary: 'Get appointments grouped by status' })
  getAppointmentsByStatus() {
    return this.adminService.getAppointmentsByStatus();
  }

  @Get('doctors/top-rated')
  @ApiOperation({ summary: 'Get top rated doctors' })
  getTopRatedDoctors(@Query('limit') limit?: number) {
    return this.adminService.getTopRatedDoctors(limit ? parseInt(limit.toString()) : 10);
  }

  @Get('appointments/recent')
  @ApiOperation({ summary: 'Get recent appointments' })
  getRecentAppointments(@Query('limit') limit?: number) {
    return this.adminService.getRecentAppointments(limit ? parseInt(limit.toString()) : 20);
  }

  @Get('users/growth')
  @ApiOperation({ summary: 'Get user growth over time' })
  getUsersGrowth() {
    return this.adminService.getUsersGrowth();
  }
}
