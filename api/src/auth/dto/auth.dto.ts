import { IsString, Length, Matches } from 'class-validator';

export class AuthDto {
  @Matches(/^\w+$/, { message: 'Только латиница, цифры и _' })
  @Length(3, 30, { message: 'Имя должно быть От 3 до 30 символов' })
  username: string;

  @IsString()
  @Length(6, 64, { message: 'пароль должен быть От 6 до 64 символов' })
  password: string;
}
