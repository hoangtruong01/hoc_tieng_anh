import { IsString, IsOptional, IsBoolean, IsEnum, IsNumber, IsUrl } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Level } from '@prisma/client';
import { Type } from 'class-transformer';

export class CreateCourseDto {
  @ApiProperty() @IsString() title: string;
  @ApiProperty() @IsString() description: string;
  @ApiPropertyOptional() @IsUrl() @IsOptional() thumbnail?: string;
  @ApiPropertyOptional({ enum: Level }) @IsEnum(Level) @IsOptional() level?: Level;
  @ApiPropertyOptional() @IsBoolean() @IsOptional() isPublished?: boolean;
  @ApiPropertyOptional() @IsNumber() @IsOptional() @Type(() => Number) order?: number;
}

export class UpdateCourseDto {
  @ApiPropertyOptional() @IsString() @IsOptional() title?: string;
  @ApiPropertyOptional() @IsString() @IsOptional() description?: string;
  @ApiPropertyOptional() @IsUrl() @IsOptional() thumbnail?: string;
  @ApiPropertyOptional({ enum: Level }) @IsEnum(Level) @IsOptional() level?: Level;
  @ApiPropertyOptional() @IsBoolean() @IsOptional() isPublished?: boolean;
  @ApiPropertyOptional() @IsNumber() @IsOptional() @Type(() => Number) order?: number;
}
