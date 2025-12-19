import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1767543860755 implements MigrationInterface {
    name = 'Migration1767543860755'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "room" DROP COLUMN "source"`);
        await queryRunner.query(`ALTER TABLE "room_usage" ADD "source" text`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "room_usage" DROP COLUMN "source"`);
        await queryRunner.query(`ALTER TABLE "room" ADD "source" text`);
    }

}
