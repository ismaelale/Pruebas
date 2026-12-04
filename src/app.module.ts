import { Module } from '@nestjs/common';
import { createObserveModule } from '@nestjs/observe';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { LoginController } from './login/login.controller.js';
import { LoginService } from './login/login.service.js';
import { LoginModule } from './login/login.module.js';
import { User } from './entities/login.entities.js';

export const { ObserveModule, ObserveInstrument } = createObserveModule();

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: '192.168.0.10',
      port: 3306,
      username: 'homelab',
      password: 'allison1230',
      database: 'pruebas',
      entities: [User],
      synchronize: true,
      autoLoadEntities: true,
      extra: {
        allowPublicKeyRetrieval: true,
      }
    }),
    LoginModule
  ],
  controllers: [AppController, LoginController],
  providers: [AppService, LoginService],
  
})
export class AppModule {}
