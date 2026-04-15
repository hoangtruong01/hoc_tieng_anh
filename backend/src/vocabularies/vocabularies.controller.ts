import { Controller, Get, Post, Patch, Delete, Body, Param, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { AuthGuard } from '@nestjs/passport';
import { VocabulariesService } from './vocabularies.service';
import { CreateVocabularyDto, UpdateVocabularyDto } from './dto/vocabulary.dto';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { Role } from '@prisma/client';
import { successResponse } from '../common/helpers/response.helper';

@ApiTags('Vocabularies')
@Controller('vocabularies')
export class VocabulariesController {
  constructor(private vocabService: VocabulariesService) {}

  @Get('lesson/:lessonId')
  @ApiOperation({ summary: 'Get vocabularies by lesson' })
  async findByLesson(@Param('lessonId') lessonId: string) {
    const data = await this.vocabService.findByLesson(lessonId);
    return successResponse(data);
  }

  @Post()
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles(Role.ADMIN)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Create vocabulary (Admin)' })
  async create(@Body() dto: CreateVocabularyDto) {
    const data = await this.vocabService.create(dto);
    return successResponse(data, 'Vocabulary created', 201);
  }

  @Patch(':id')
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles(Role.ADMIN)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Update vocabulary (Admin)' })
  async update(@Param('id') id: string, @Body() dto: UpdateVocabularyDto) {
    const data = await this.vocabService.update(id, dto);
    return successResponse(data, 'Vocabulary updated');
  }

  @Delete(':id')
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles(Role.ADMIN)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Delete vocabulary (Admin)' })
  async remove(@Param('id') id: string) {
    await this.vocabService.remove(id);
    return successResponse(null, 'Vocabulary deleted');
  }
}
