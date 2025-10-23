import { ApiProperty } from "@nestjs/swagger";


export class CreateRefreshTokenDto {
    @ApiProperty({example: 'Id', description: "something else"})
    userId: number;

    @ApiProperty({example: "string", description: "something else"})
    token: string;
}
