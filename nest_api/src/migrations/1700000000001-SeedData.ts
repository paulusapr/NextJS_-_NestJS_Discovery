import { MigrationInterface, QueryRunner } from 'typeorm';
import * as bcrypt from 'bcrypt';

export class SeedData1700000000001 implements MigrationInterface {
  name = 'SeedData1700000000001';

  public async up(queryRunner: QueryRunner): Promise<void> {
    // Insert dummy admin data
    const adminPasswordHash = await bcrypt.hash('admin123', 10);
    
    await queryRunner.query(`
      INSERT INTO admins (first_name, last_name, email, date_of_birth, gender, passwordHash) VALUES
      ('John', 'Doe', 'admin@company.com', '1985-03-15', 'male', '${adminPasswordHash}'),
      ('Jane', 'Smith', 'jane.admin@company.com', '1990-07-22', 'female', '${adminPasswordHash}'),
      ('Mike', 'Johnson', 'mike.admin@company.com', '1988-11-08', 'male', '${adminPasswordHash}')
    `);

    // Insert dummy employee data
    await queryRunner.query(`
      INSERT INTO employees (first_name, last_name, email, phone_number, address, gender) VALUES
      ('Alice', 'Brown', 'alice.brown@company.com', '+1234567890', '123 Main St, New York, NY 10001', 'female'),
      ('Bob', 'Wilson', 'bob.wilson@company.com', '+1234567891', '456 Oak Ave, Los Angeles, CA 90210', 'male'),
      ('Carol', 'Davis', 'carol.davis@company.com', '+1234567892', '789 Pine Rd, Chicago, IL 60601', 'female'),
      ('David', 'Miller', 'david.miller@company.com', '+1234567893', '321 Elm St, Houston, TX 77001', 'male'),
      ('Eva', 'Garcia', 'eva.garcia@company.com', '+1234567894', '654 Maple Dr, Phoenix, AZ 85001', 'female'),
      ('Frank', 'Martinez', 'frank.martinez@company.com', '+1234567895', '987 Cedar Ln, Philadelphia, PA 19101', 'male'),
      ('Grace', 'Anderson', 'grace.anderson@company.com', '+1234567896', '147 Birch Way, San Antonio, TX 78201', 'female'),
      ('Henry', 'Taylor', 'henry.taylor@company.com', '+1234567897', '258 Spruce St, San Diego, CA 92101', 'male')
    `);

    // Insert dummy leave data
    await queryRunner.query(`
      INSERT INTO leaves (employeeId, reason, start_date, end_date) VALUES
      (1, 'Family vacation', '2024-01-15', '2024-01-17'),
      (1, 'Medical appointment', '2024-02-10', '2024-02-10'),
      (2, 'Wedding', '2024-03-05', '2024-03-08'),
      (3, 'Sick leave', '2024-01-20', '2024-01-22'),
      (4, 'Personal emergency', '2024-02-15', '2024-02-16'),
      (5, 'Holiday', '2024-04-01', '2024-04-05'),
      (6, 'Conference', '2024-03-20', '2024-03-22'),
      (7, 'Maternity leave', '2024-05-01', '2024-05-31'),
      (8, 'Training', '2024-02-25', '2024-02-27')
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    // Remove seed data
    await queryRunner.query(`DELETE FROM leaves`);
    await queryRunner.query(`DELETE FROM employees`);
    await queryRunner.query(`DELETE FROM admins`);
  }
}
