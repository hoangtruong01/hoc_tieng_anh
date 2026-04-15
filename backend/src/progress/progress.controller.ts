import { Controller, Get, Post, Body, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { AuthGuard } from '@nestjs/passport';
import { ProgressService } from './progress.service';
import { UpsertProgressDto } from './dto/progress.dto';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { successResponse } from '../common/helpers/response.helper';

@ApiTags('Progress')
@UseGuards(AuthGuard('jwt'))
@ApiBearerAuth()
@Controller('progress')
export class ProgressController {
  constructor(private progressService: ProgressService) {}

  @Get()
  @ApiOperation({ summary: 'Get my progress' })
  async getMyProgress(@CurrentUser() user: any) {
    const data = await this.progressService.getMyProgress(user.id);
    return successResponse(data);
  }

  @Get('stats')
  @ApiOperation({ summary: 'Get my stats' })
  async getStats(@CurrentUser() user: any) {
    const data = await this.progressService.getStats(user.id);
    return successResponse(data);
  }

  @Post()
  @ApiOperation({ summary: 'Update progress' })
  async upsert(@CurrentUser() user: any, @Body() dto: UpsertProgressDto) {
    const data = await this.progressService.upsert(user.id, dto);
    return successResponse(data, 'Progress updated');
  }
}
