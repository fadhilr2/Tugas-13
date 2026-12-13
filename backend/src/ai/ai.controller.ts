import { Body, Controller, HttpCode, HttpStatus, Post, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard.js';
import { AiService } from './ai.service.js';
import { SuggestPriorityDto } from './dto/suggest-priority.dto.js';

@Controller('ai')
@UseGuards(JwtAuthGuard)
export class AiController {
  constructor(private readonly aiService: AiService) {}

  // Hanya mengembalikan DRAF saran; tidak menyimpan apa pun ke database.
  @Post('suggest-priority')
  @HttpCode(HttpStatus.OK)
  suggestPriority(@Body() dto: SuggestPriorityDto) {
    return this.aiService.suggestPriority(dto);
  }
}
