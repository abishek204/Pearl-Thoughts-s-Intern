import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getStatus(): object {
    return {
      message: 'Schedula API is running 🚀',
      version: '1.0.0',
      timestamp: new Date().toISOString(),
      documentation: 'API documentation coming soon',
    };
  }
}
