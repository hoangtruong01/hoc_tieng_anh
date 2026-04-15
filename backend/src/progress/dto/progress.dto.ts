import { IsString, IsOptional, IsBoolean, IsNumber } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';

export class UpsertProgressDto {
  @ApiProperty() @IsString() courseId: string;
  @ApiPropertyOptional() @IsString() @IsOptional() lessonId?: string;
  @ApiPropertyOptional() @IsBoolean() @IsOptional() isCompleted?: boolean;
  @ApiPropertyOptional() @IsNumber() @IsOptional() @Type(() => Number) score?: number;
}
