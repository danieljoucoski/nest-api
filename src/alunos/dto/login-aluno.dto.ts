import { IsString, IsNotEmpty, IsEmail, IsOptional } from 'class-validator';

export class LoginAlunoDto{
    @IsEmail({},{message:"Informe um email valido"})
    email:string;

    @IsString()
    @IsNotEmpty({message:"Senha é obrigatoria"})
    senha:string;

}