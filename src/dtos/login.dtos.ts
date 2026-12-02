import { IsString } from "class-validator";


export class UserDto{
    @IsString()
    nombre?: string;
    @IsString()
    contraseña?: string;
}