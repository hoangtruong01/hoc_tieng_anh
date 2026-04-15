import { Controller, Get, Post, Delete, Body, Param, UseGuards, Query } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { AuthGuard } from '@nestjs/passport';
import { QuizzesService } from './quizzes.service';
import { CreateQuizDto, SubmitAnswerDto } from './dto/quiz.dto';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { Role } from '@prisma/client';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { successResponse } from '../common/helpers/response.helper';

@ApiTags('Quizzes')
@Controller('quizzes')
export class QuizzesController {
  constructor(private quizzesService: QuizzesService) {}

  @Get('lesson/:lessonId')
  @ApiOperation({ summary: 'Get quizzes by lesson' })
  async findByLesson(@Param('lessonId') lessonId: string) {
    const data = await this.quizzesService.findByLesson(lessonId);
    return successResponse(data);
  }

  @Post('submit')
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Submit quiz answer' })
  async submitAnswer(@CurrentUser() user: any, @Body() dto: SubmitAnswerDto) {
    const data = await this.quizzesService.submitAnswer(user.id, dto);
    return successResponse(data, 'Answer submitted');
  }

  @Get('results/my')
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get my quiz results' })
  async getMyResults(@CurrentUser() user: any, @Query('lessonId') lessonId?: string) {
    const data = await this.quizzesService.getResults(user.id, lessonId);
    return successResponse(data);
  }

  @Post()
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles(Role.ADMIN)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Create quiz (Admin)' })
  async create(@Body() dto: CreateQuizDto) {
    const data = await this.quizzesService.create(dto);
    return successResponse(data, 'Quiz created', 201);
  }

  @Delete(':id')
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles(Role.ADMIN)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Delete quiz (Admin)' })
  async remove(@Param('id') id: string) {
    await this.quizzesService.remove(id);
    return successResponse(null, 'Quiz deleted');
  }
}
