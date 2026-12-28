import { IsOptional, IsString, MaxLength } from 'class-validator';

// Same limit as the lobby_requests.message column (varchar 300).
// Without this DTO a longer message reached the database and gave a 500.
export class JoinInviteDto {
    @IsOptional()
    @IsString()
    @MaxLength(300)
    message?: string;
}