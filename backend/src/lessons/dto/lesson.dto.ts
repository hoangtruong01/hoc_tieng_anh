import { IsString, IsOptional, IsBoolean, IsNumber, IsUrl } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';

export class CreateLessonDto {
  @ApiProperty() @IsString() courseId: string;
  @ApiProperty() @IsString() title: string;
  @ApiProperty() @IsString() content: string;
  @ApiPropertyOptional() @IsUrl() @IsOptional() videoUrl?: string;
  @ApiPropertyOptional() @IsNumber() @IsOptional() @Type(() => Number) duration?: number;
  @ApiPropertyOptional() @IsNumber() @IsOptional() @Type(() => Number) order?: number;
  @ApiPropertyOptional() @IsBoolean() @IsOptional() isPublished?: boolean;
}

export class UpdateLessonDto {
  @ApiPropertyOptional() @IsString() @IsOptional() title?: string;
  @ApiPropertyOptional() @IsString() @IsOptional() content?: string;
  @ApiPropertyOptional() @IsUrl() @IsOptional() videoUrl?: string;
  @ApiPropertyOptional() @IsNumber() @IsOptional() @Type(() => Number) duration?: number;
  @ApiPropertyOptional() @IsNumber() @IsOptional() @Type(() => Number) order?: number;
  @ApiPropertyOptional() @IsBoolean() @IsOptional() isPublished?: boolean;
}
