import { Transform } from 'class-transformer';
import { IsInt, IsNotEmpty, Max, Min } from 'class-validator';

export class CreateReviewDto {
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsNotEmpty({ message: 'Введите текст' })
  text: string;

  @IsInt()
  @Min(1)
  @Max(5)
  foodRating: number;

  @IsInt()
  @Min(1)
  @Max(5)
  serviceRating: number;

  @IsInt()
  @Min(1)
  @Max(5)
  interiorRating: number;
}
