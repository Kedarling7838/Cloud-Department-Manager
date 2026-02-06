import { users, departmentRecords, type User, type InsertUser, type Record, type InsertRecord } from "@shared/schema";
import { db } from "./db";
import { eq } from "drizzle-orm";

export interface IStorage {
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  getRecords(): Promise<Record[]>;
  getRecordsByDepartment(department: string): Promise<Record[]>;
  createRecord(record: InsertRecord): Promise<Record>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: number): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db.insert(users).values(insertUser).returning();
    return user;
  }

  async getRecords(): Promise<Record[]> {
    return await db.select().from(departmentRecords);
  }

  async getRecordsByDepartment(department: string): Promise<Record[]> {
    return await db.select().from(departmentRecords).where(eq(departmentRecords.department, department));
  }

  async createRecord(record: InsertRecord): Promise<Record> {
    const [newRecord] = await db.insert(departmentRecords).values(record).returning();
    return newRecord;
  }
}

export const storage = new DatabaseStorage();
