import { Transform } from 'class-transformer';
import { Equals, IsNotEmpty, MaxLength } from 'class-validator';
const trim = ({ value }: { value: unknown }) =>
  typeof value === 'string' ? value.trim() : value;

export class CreatePlaceDto {
  @Transform(trim)
  @IsNotEmpty({ message: 'Введите название' })
  @MaxLength(255, { message: 'Слишком длинное название' })
  title: string;

  @Transform(trim)
  @IsNotEmpty({ message: 'Введите описание' })
  description: string;

  @Transform(({ value }) => value === 'true' || value === true)
  @Equals(true, { message: 'Примите условия' })
  consent: boolean;
}
