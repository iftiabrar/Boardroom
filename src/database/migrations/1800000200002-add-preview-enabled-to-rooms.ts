import { MigrationInterface, QueryRunner, TableColumn } from "typeorm";

// preview_enabled: may visitors with an invite link see the pre-join preview of this room?
// It is a new migration (instead of editing 1800000200000), so databases that already ran
// the old migrations also get the column. Existing rooms get the default (true).
// The number is chosen by hand: migration:create gives a smaller number, which would run before the rooms table exists.
export class AddPreviewEnabledToRooms1800000200002 implements MigrationInterface {
    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.addColumn(
            "rooms",
            new TableColumn({ name: "preview_enabled", type: "boolean", default: true }),
        );
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.dropColumn("rooms", "preview_enabled");
    }
}