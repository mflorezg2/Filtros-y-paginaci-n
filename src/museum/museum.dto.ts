/* eslint-disable prettier/prettier */
import {IsNotEmpty, IsString, IsUrl, IsInt} from 'class-validator';
import { Type } from 'class-transformer';
export class MuseumDto {

 @IsString()
 @IsNotEmpty()
 readonly name: string;
 
 @IsString()
 @IsNotEmpty()
 readonly description: string;
 
 @IsString()
 @IsNotEmpty()
 readonly address: string;
 
 @IsString()
 @IsNotEmpty()
 readonly city: string;
 
 @IsUrl()
 @IsNotEmpty()
 readonly image: string;

@IsNotEmpty()
@Type(() => Number)
@IsInt()
 readonly foundedBefore: number;
}