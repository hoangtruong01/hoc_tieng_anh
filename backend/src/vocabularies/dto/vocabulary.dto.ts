import { IsString, IsOptional } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateVocabularyDto {
  @ApiProperty() @IsString() lessonId: string;
  @ApiProperty() @IsString() word: string;
  @ApiPropertyOptional() @IsString() @IsOptional() pronunciation?: string;
  @ApiProperty() @IsString() meaning: string;
  @ApiPropertyOptional() @IsString() @IsOptional() example?: string;
  @ApiPropertyOptional() @IsString() @IsOptional() imageUrl?: string;
  @ApiPropertyOptional() @IsString() @IsOptional() audioUrl?: string;
}

export class UpdateVocabularyDto {
  @ApiPropertyOptional() @IsString() @IsOptional() word?: string;
  @ApiPropertyOptional() @IsString() @IsOptional() pronunciation?: string;
  @ApiPropertyOptional() @IsString() @IsOptional() meaning?: string;
  @ApiPropertyOptional() @IsString() @IsOptional() example?: string;
}
