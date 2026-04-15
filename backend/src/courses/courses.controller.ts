import { Controller, Get, Post, Patch, Delete, Body, Param, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { AuthGuard } from '@nestjs/passport';
import { CoursesService } from './courses.service';
import { CreateCourseDto, UpdateCourseDto } from './dto/course.dto';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { Role } from '@prisma/client';
import { successResponse } from '../common/helpers/response.helper';

@ApiTags('Courses')
@Controller('courses')
export class CoursesController {
  constructor(private coursesService: CoursesService) {}

  @Get()
  @ApiOperation({ summary: 'Get all published courses' })
  async findAll() {
    const data = await this.coursesService.findAll();
    return successResponse(data);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get course by id' })
  async findOne(@Param('id') id: string) {
    const data = await this.coursesService.findOne(id);
    return successResponse(data);
  }

  @Post()
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles(Role.ADMIN)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Create course (Admin)' })
  async create(@Body() dto: CreateCourseDto) {
    const data = await this.coursesService.create(dto);
    return successResponse(data, 'Course created', 201);
  }

  @Patch(':id')
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles(Role.ADMIN)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Update course (Admin)' })
  async update(@Param('id') id: string, @Body() dto: UpdateCourseDto) {
    const data = await this.coursesService.update(id, dto);
    return successResponse(data, 'Course updated');
  }

  @Delete(':id')
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles(Role.ADMIN)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Delete course (Admin)' })
  async remove(@Param('id') id: string) {
    await this.coursesService.remove(id);
    return successResponse(null, 'Course deleted');
  }
}
