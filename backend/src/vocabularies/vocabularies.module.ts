import { Module } from '@nestjs/common';
import { VocabulariesService } from './vocabularies.service';
import { VocabulariesController } from './vocabularies.controller';

@Module({
  providers: [VocabulariesService],
  controllers: [VocabulariesController],
})
export class VocabulariesModule {}
