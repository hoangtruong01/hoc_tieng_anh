import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateVocabularyDto, UpdateVocabularyDto } from './dto/vocabulary.dto';

@Injectable()
export class VocabulariesService {
  constructor(private prisma: PrismaService) {}

  async findByLesson(lessonId: string) {
    return this.prisma.vocabulary.findMany({
      where: { lessonId },
      orderBy: { createdAt: 'asc' },
    });
  }

  async findOne(id: string) {
    const vocab = await this.prisma.vocabulary.findUnique({ where: { id } });
    if (!vocab) throw new NotFoundException('Vocabulary not found');
    return vocab;
  }

  async create(dto: CreateVocabularyDto) {
    return this.prisma.vocabulary.create({ data: dto });
  }

  async update(id: string, dto: UpdateVocabularyDto) {
    await this.findOne(id);
    return this.prisma.vocabulary.update({ where: { id }, data: dto });
  }

  async remove(id: string) {
    await this.findOne(id);
    return this.prisma.vocabulary.delete({ where: { id } });
  }
}
