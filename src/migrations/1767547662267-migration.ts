import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1767547662267 implements MigrationInterface {
    name = 'Migration1767547662267'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "room_usage" ADD "additionalDiscount" integer NOT NULL DEFAULT '0'`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "room_usage" DROP COLUMN "additionalDiscount"`);
    }

}
