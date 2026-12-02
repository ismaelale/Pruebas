import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from '../entities/login.entities.js';
import { Repository } from 'typeorm';
import { UserDto } from '../dtos/login.dtos.js';

@Injectable()
export class LoginService {

    

  constructor(@InjectRepository(User) private readonly userRepo: Repository<User>){}


  async guardarDatos(usuarios: UserDto){

    try{
        const ingreso = await this.userRepo.create({
        nombre: usuarios.nombre,
        contraseña: usuarios.contraseña
    })

    return await this.userRepo.save(ingreso)
    }catch(e){
        console.error(e)
    }
    
  }

}
