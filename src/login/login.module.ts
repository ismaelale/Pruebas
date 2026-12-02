import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from '../entities/login.entities.js';
import { LoginService } from './login.service.js';
import { LoginController } from './login.controller.js';

@Module({
    imports: [TypeOrmModule.forFeature([User])],
    providers: [LoginService],
    controllers: [LoginController],
    exports: [TypeOrmModule]
})
export class LoginModule {}
