import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { UpsertProgressDto } from './dto/progress.dto';

@Injectable()
export class ProgressService {
  constructor(private prisma: PrismaService) {}

  async getMyProgress(userId: string) {
    return this.prisma.progress.findMany({
      where: { userId },
      include: {
        course: { select: { id: true, title: true, level: true } },
        lesson: { select: { id: true, title: true } },
      },
      orderBy: { updatedAt: 'desc' },
    });
  }

  async upsert(userId: string, dto: UpsertProgressDto) {
    const { courseId, lessonId, isCompleted, score } = dto;
    return this.prisma.progress.upsert({
      where: { userId_courseId_lessonId: { userId, courseId, lessonId: lessonId ?? null } },
      update: {
        isCompleted: isCompleted ?? false,
        score,
        completedAt: isCompleted ? new Date() : null,
      },
      create: {
        userId, courseId, lessonId,
        isCompleted: isCompleted ?? false,
        score,
        completedAt: isCompleted ? new Date() : null,
      },
    });
  }

  async getStats(userId: string) {
    const [total, completed] = await Promise.all([
      this.prisma.progress.count({ where: { userId } }),
      this.prisma.progress.count({ where: { userId, isCompleted: true } }),
    ]);
    return { total, completed, rate: total ? Math.round((completed / total) * 100) : 0 };
  }
}
