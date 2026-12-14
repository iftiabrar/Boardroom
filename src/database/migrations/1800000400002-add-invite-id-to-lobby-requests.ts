import { MigrationInterface, QueryRunner, TableColumn, TableForeignKey } from 'typeorm';

// lobby-request.entity.ts has an invite_id column (which invite a join request came through),
// but 1800000400001 never created it, so every lobby query failed with "column invite_id does not exist".
// A new migration (instead of editing 1800000400001) also fixes databases that already ran the old one.
export class AddInviteIdToLobbyRequests1800000400002 implements MigrationInterface {
    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.addColumn(
            'lobby_requests',
            new TableColumn({ name: 'invite_id', type: 'uuid', isNullable: true }),
        );
        // If an invite is deleted, old requests stay and only lose the link
        await queryRunner.createForeignKey(
            'lobby_requests',
            new TableForeignKey({
                columnNames: ['invite_id'],
                referencedTableName: 'invites',
                referencedColumnNames: ['id'],
                onDelete: 'SET NULL',
            }),
        );
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        const table = await queryRunner.getTable('lobby_requests');
        const fk = table?.foreignKeys.find((f) => f.columnNames.includes('invite_id'));
        if (fk) await queryRunner.dropForeignKey('lobby_requests', fk);
        await queryRunner.dropColumn('lobby_requests', 'invite_id');
    }
}
