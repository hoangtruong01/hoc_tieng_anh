import { IsString, IsOptional, IsEnum, IsArray, IsNumber } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { QuizType } from '@prisma/client';
import { Type } from 'class-transformer';

export class CreateQuizDto {
  @ApiProperty() @IsString() lessonId: string;
  @ApiProperty() @IsString() question: string;
  @ApiPropertyOptional({ enum: QuizType }) @IsEnum(QuizType) @IsOptional() type?: QuizType;
  @ApiProperty({ type: [String] }) @IsArray() @IsString({ each: true }) options: string[];
  @ApiProperty() @IsString() answer: string;
  @ApiPropertyOptional() @IsString() @IsOptional() explain?: string;
  @ApiPropertyOptional() @IsNumber() @IsOptional() @Type(() => Number) order?: number;
}

export class SubmitAnswerDto {
  @ApiProperty() @IsString() quizId: string;
  @ApiProperty() @IsString() answer: string;
}
