
import {
  IsString,
  IsNotEmpty,
  IsDateString,
} from 'class-validator';

export class CreateBookingDto {
  @IsString()
  @IsNotEmpty()
  spaceId: string;

  @IsDateString()
  startAt: string;

  @IsDateString()
  endAt: string;
}
