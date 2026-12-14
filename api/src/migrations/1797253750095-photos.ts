import { MigrationInterface, QueryRunner } from "typeorm";

export class Photos1797253750095 implements MigrationInterface {
    name = 'Photos1797253750095'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE \`photos\` (\`id\` int NOT NULL AUTO_INCREMENT, \`file\` varchar(255) NOT NULL, \`placeId\` int NOT NULL, \`userId\` int NOT NULL, PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`ALTER TABLE \`photos\` ADD CONSTRAINT \`FK_7cb0ab6df49ccf020a2eeed6139\` FOREIGN KEY (\`placeId\`) REFERENCES \`places\`(\`id\`) ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`photos\` ADD CONSTRAINT \`FK_74da4f305b050f7d27c73b04263\` FOREIGN KEY (\`userId\`) REFERENCES \`users\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`photos\` DROP FOREIGN KEY \`FK_74da4f305b050f7d27c73b04263\``);
        await queryRunner.query(`ALTER TABLE \`photos\` DROP FOREIGN KEY \`FK_7cb0ab6df49ccf020a2eeed6139\``);
        await queryRunner.query(`DROP TABLE \`photos\``);
    }

}
