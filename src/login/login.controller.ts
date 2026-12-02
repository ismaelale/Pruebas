import { Body, Controller, Post } from '@nestjs/common';
import { UserDto } from '../dtos/login.dtos.js';
import { LoginService } from './login.service.js';

@Controller('login')
export class LoginController {

    constructor(private readonly loginser: LoginService){}

    @Post('agregar')
        async postAdd(@Body() usuario: UserDto){
        return await this.loginser.guardarDatos(usuario)
    }

}
