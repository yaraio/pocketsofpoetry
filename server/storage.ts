import { type Poem, type InsertPoem, type User, type InsertUser, poems, users } from "@shared/schema";
import { eq } from "drizzle-orm";
import { drizzle } from "drizzle-orm/node-postgres";
import pg from "pg";

const pool = new pg.Pool({
  connectionString: process.env.DATABASE_URL,
});

export const db = drizzle(pool);

export interface IStorage {
  getPoems(): Promise<Poem[]>;
  getPoem(id: string): Promise<Poem | undefined>;
  createPoem(poem: InsertPoem): Promise<Poem>;
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
}

export class DatabaseStorage implements IStorage {
  async getPoems(): Promise<Poem[]> {
    return db.select().from(poems).orderBy(poems.sortOrder);
  }

  async getPoem(id: string): Promise<Poem | undefined> {
    const result = await db.select().from(poems).where(eq(poems.id, id));
    return result[0];
  }

  async createPoem(poem: InsertPoem): Promise<Poem> {
    const result = await db.insert(poems).values(poem).returning();
    return result[0];
  }

  async getUser(id: string): Promise<User | undefined> {
    const result = await db.select().from(users).where(eq(users.id, id));
    return result[0];
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const result = await db.select().from(users).where(eq(users.username, username));
    return result[0];
  }

  async createUser(user: InsertUser): Promise<User> {
    const result = await db.insert(users).values(user).returning();
    return result[0];
  }
}

export const storage = new DatabaseStorage();
