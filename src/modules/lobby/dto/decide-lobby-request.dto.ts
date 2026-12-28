import { IsEnum, IsOptional } from 'class-validator';
import { RoomRole } from '@/common/enums/room-role.enum';

// No default here: an empty role means "use the role of the invite" (see LobbyService.approveRequest)
export class ApproveLobbyRequestDto {
    @IsOptional()
    @IsEnum(RoomRole)
    role?: RoomRole;
}