import {IsInt, IsNotEmpty, IsNumber, IsString} from "class-validator";


export class CreateItemDto {

    @IsString()
    @IsNotEmpty()
    name: string

    @IsString()
    @IsNotEmpty()
    type: string

    @IsNumber()
    @IsInt()
    quantity: number
    
    @IsNumber()
    pricePerUnit: number

}
