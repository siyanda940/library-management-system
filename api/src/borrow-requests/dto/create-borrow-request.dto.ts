
import {
  IsArray,
  ArrayNotEmpty,
  IsString,
  ArrayUnique,
} from 'class-validator';

export class CreateBorrowRequestDto {
  @IsArray()
  @ArrayNotEmpty()
  @ArrayUnique()
  @IsString({ each: true })
  bookIds: string[];
}
