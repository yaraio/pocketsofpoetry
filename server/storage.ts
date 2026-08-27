import { type Poem, type InsertPoem, type Writing, type InsertWriting, type User, type InsertUser } from "@shared/schema";

export interface IStorage {
  getPoems(): Promise<Poem[]>;
  getPoem(id: string): Promise<Poem | undefined>;
  createPoem(poem: InsertPoem): Promise<Poem>;
  getWritings(): Promise<Writing[]>;
  getWriting(id: string): Promise<Writing | undefined>;
  createWriting(writing: InsertWriting): Promise<Writing>;
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
}

function generateId() {
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}

class MemoryStorage implements IStorage {
  private poems: Poem[] = [];
  private writings: Writing[] = [];
  private users: User[] = [];

  async getPoems(): Promise<Poem[]> {
    return [...this.poems].sort((a, b) => a.sortOrder - b.sortOrder);
  }

  async getPoem(id: string): Promise<Poem | undefined> {
    return this.poems.find((p) => p.id === id);
  }

  async createPoem(poem: InsertPoem): Promise<Poem> {
    const newPoem: Poem = { id: generateId(), sortOrder: 0, epigraph: null, collection: null, dateWritten: null, ...poem };
    this.poems.push(newPoem);
    return newPoem;
  }

  async getWritings(): Promise<Writing[]> {
    return [...this.writings].sort((a, b) => a.sortOrder - b.sortOrder);
  }

  async getWriting(id: string): Promise<Writing | undefined> {
    return this.writings.find((w) => w.id === id);
  }

  async createWriting(writing: InsertWriting): Promise<Writing> {
    const newWriting: Writing = { id: generateId(), sortOrder: 0, epigraph: null, dateWritten: null, ...writing };
    this.writings.push(newWriting);
    return newWriting;
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.find((u) => u.id === id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return this.users.find((u) => u.username === username);
  }

  async createUser(user: InsertUser): Promise<User> {
    const newUser: User = { id: generateId(), ...user };
    this.users.push(newUser);
    return newUser;
  }
}

export const storage = new MemoryStorage();

// stub so seed.ts import of db doesn't break
export const db = null as any;
