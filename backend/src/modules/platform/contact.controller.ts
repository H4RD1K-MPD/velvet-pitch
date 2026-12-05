import { Body, Controller, HttpCode, Ip, Post } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { Throttle } from '@nestjs/throttler';
import { Public } from '../../common/decorators/public.decorator.js';
import { ZodBody } from '../../common/zod.js';
import { contactSchema, type ContactInput } from './contact.schemas.js';
import { ContactService } from './contact.service.js';

@ApiTags('public')
@Controller('public/contact')
export class PublicContactController {
  constructor(private readonly svc: ContactService) {}

  @Public()
  @Throttle({ default: { limit: 5, ttl: 3_600_000 } })
  @HttpCode(202)
  @Post()
  async submit(@Body(ZodBody(contactSchema)) body: ContactInput, @Ip() ip: string) {
    await this.svc.send(body, ip);
    return { ok: true };
  }
}
