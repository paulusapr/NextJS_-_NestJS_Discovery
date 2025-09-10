import { NestFactory } from '@nestjs/core';
import { AppModule } from '../app.module';
import { SeederService } from './seeder.service';

async function runSeeder() {
  const app = await NestFactory.createApplicationContext(AppModule);
  const seederService = app.get(SeederService);

  try {
    await seederService.seedData();
  } catch (error) {
    console.error('Error seeding data:', error);
  } finally {
    await app.close();
  }
}

runSeeder();
