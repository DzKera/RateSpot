import { MigrationInterface, QueryRunner } from "typeorm";

export class Places1797242488345 implements MigrationInterface {
    name = 'Places1797242488345'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE \`places\` (\`id\` int NOT NULL AUTO_INCREMENT, \`title\` varchar(255) NOT NULL, \`description\` text NOT NULL, \`image\` varchar(255) NOT NULL, \`userId\` int NOT NULL, \`createdAt\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`ALTER TABLE \`places\` ADD CONSTRAINT \`FK_41f795cb1cf769256b87e548aa2\` FOREIGN KEY (\`userId\`) REFERENCES \`users\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`places\` DROP FOREIGN KEY \`FK_41f795cb1cf769256b87e548aa2\``);
        await queryRunner.query(`DROP TABLE \`places\``);
    }

}
