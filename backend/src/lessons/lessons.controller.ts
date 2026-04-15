import { Controller, Get, Post, Patch, Delete, Body, Param, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { AuthGuard } from '@nestjs/passport';
import { LessonsService } from './lessons.service';
import { CreateLessonDto, UpdateLessonDto } from './dto/lesson.dto';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { Role } from '@prisma/client';
import { successResponse } from '../common/helpers/response.helper';

@ApiTags('Lessons')
@Controller('lessons')
export class LessonsController {
  constructor(private lessonsService: LessonsService) {}

  @Get('course/:courseId')
  @ApiOperation({ summary: 'Get lessons by course' })
  async findByCourse(@Param('courseId') courseId: string) {
    const data = await this.lessonsService.findByCourse(courseId);
    return successResponse(data);
  }

  @Get(':id')
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get lesson detail' })
  async findOne(@Param('id') id: string) {
    const data = await this.lessonsService.findOne(id);
    return successResponse(data);
  }

  @Post()
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles(Role.ADMIN)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Create lesson (Admin)' })
  async create(@Body() dto: CreateLessonDto) {
    const data = await this.lessonsService.create(dto);
    return successResponse(data, 'Lesson created', 201);
  }

  @Patch(':id')
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles(Role.ADMIN)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Update lesson (Admin)' })
  async update(@Param('id') id: string, @Body() dto: UpdateLessonDto) {
    const data = await this.lessonsService.update(id, dto);
    return successResponse(data, 'Lesson updated');
  }

  @Delete(':id')
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles(Role.ADMIN)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Delete lesson (Admin)' })
  async remove(@Param('id') id: string) {
    await this.lessonsService.remove(id);
    return successResponse(null, 'Lesson deleted');
  }
}
