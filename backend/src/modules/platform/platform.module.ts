import { Module } from '@nestjs/common';
import { PublicContactController } from './contact.controller.js';
import { ContactService } from './contact.service.js';
import { PlatformController, WellKnownController } from './platform.controller.js';
import { AdminSiteInfoController, PublicSiteInfoController } from './site-info.controller.js';
import { SiteInfoService } from './site-info.service.js';
import { TelemetryService } from './telemetry.service.js';

@Module({
  controllers: [WellKnownController, PlatformController, PublicSiteInfoController, AdminSiteInfoController, PublicContactController],
  providers: [TelemetryService, SiteInfoService, ContactService],
})
export class PlatformModule {}
