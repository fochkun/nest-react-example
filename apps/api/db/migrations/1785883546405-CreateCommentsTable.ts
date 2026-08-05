import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateCommentsTable1785883546405 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
      CREATE SCHEMA IF NOT EXISTS "example-app"
    `);

    await queryRunner.query(`
      CREATE TABLE "example-app"."comments" (
        "id"        SERIAL        NOT NULL,
        "text"      VARCHAR       NOT NULL,
        "likes"     INTEGER       NOT NULL DEFAULT 0,
        "updatedAt" TIMESTAMP     NOT NULL DEFAULT now(),

        CONSTRAINT "PK_comments_id"
          PRIMARY KEY ("id"),

        CONSTRAINT "CK_comments_likes_non_negative"
          CHECK ("likes" >= 0)
      )
    `);

    await queryRunner.query(`
      CREATE INDEX "IX_comments_updated_at"
        ON "example-app"."comments" ("updatedAt" DESC)
    `);

    await queryRunner.query(`
      CREATE INDEX "IX_comments_likes"
        ON "example-app"."comments" ("likes" DESC)
    `);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
      DROP INDEX IF EXISTS "example-app"."IX_comments_likes"
    `);

    await queryRunner.query(`
      DROP INDEX IF EXISTS "example-app"."IX_comments_updated_at"
    `);

    await queryRunner.query(`
      DROP TABLE IF EXISTS "example-app"."comments"
    `);

    await queryRunner.query(`
      DROP SCHEMA IF EXISTS "example-app"
    `);
    }

}
