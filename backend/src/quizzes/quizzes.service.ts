import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateQuizDto, SubmitAnswerDto } from './dto/quiz.dto';

@Injectable()
export class QuizzesService {
  constructor(private prisma: PrismaService) {}

  async findByLesson(lessonId: string) {
    return this.prisma.quiz.findMany({
      where: { lessonId },
      orderBy: { order: 'asc' },
    });
  }

  async submitAnswer(userId: string, dto: SubmitAnswerDto) {
    const quiz = await this.prisma.quiz.findUnique({ where: { id: dto.quizId } });
    if (!quiz) throw new NotFoundException('Quiz not found');

    const isCorrect = quiz.answer.toLowerCase() === dto.answer.toLowerCase();
    const result = await this.prisma.quizResult.create({
      data: { userId, quizId: dto.quizId, userAnswer: dto.answer, isCorrect },
    });
    return { ...result, correctAnswer: isCorrect ? undefined : quiz.answer, explain: quiz.explain };
  }

  async getResults(userId: string, lessonId?: string) {
    return this.prisma.quizResult.findMany({
      where: { userId, ...(lessonId ? { quiz: { lessonId } } : {}) },
      include: { quiz: { select: { question: true, lessonId: true } } },
      orderBy: { createdAt: 'desc' },
    });
  }

  async create(dto: CreateQuizDto) {
    return this.prisma.quiz.create({ data: { ...dto, options: dto.options } });
  }

  async remove(id: string) {
    const quiz = await this.prisma.quiz.findUnique({ where: { id } });
    if (!quiz) throw new NotFoundException('Quiz not found');
    return this.prisma.quiz.delete({ where: { id } });
  }
}
