import { IsString, IsEmail, IsDateString, IsTimeZone, IsInt, Min, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateReservationDto {
  @ApiProperty({ example: 'Jean' })
  @IsString()
  firstName: string;

  @ApiProperty({ example: 'Dupont' })
  @IsString()
  lastName: string;

  @ApiProperty({ example: 'jean.dupont@example.com' })
  @IsEmail()
  email: string;

  @ApiProperty({ example: '+225 07 12 34 56 78' })
  @IsString()
  phone: string;

  @ApiProperty({ example: '2024-03-15' })
  @IsDateString()
  reservationDate: string;

  @ApiProperty({ example: '19:30' })
  @IsString()
  reservationTime: string;

  @ApiProperty({ example: 2, minimum: 1 })
  @IsInt()
  @Min(1)
  numberOfGuests: number;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  specialRequests?: string;
}

