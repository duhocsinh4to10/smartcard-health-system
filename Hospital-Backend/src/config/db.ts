import prisma from './prisma';

class Database {
  async connect(): Promise<void> {
    await prisma.$connect();
    console.log('PostgreSQL database connected successfully');
  }
}

export default Database;
