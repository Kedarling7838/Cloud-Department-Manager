import { pgTable, text, serial, varchar } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  role: text("role").notNull(), // 'admin', 'academics', 'exams', 'finance'
});

export const departmentRecords = pgTable("department_records", {
  id: serial("id").primaryKey(),
  department: text("department").notNull(), // 'academics', 'exams', 'finance'
  title: text("title").notNull(),
  content: text("content").notNull(),
  sensitivityLevel: text("sensitivity_level").notNull(), // 'public', 'confidential', 'restricted'
});

export const insertUserSchema = createInsertSchema(users);
export const insertRecordSchema = createInsertSchema(departmentRecords);

export type User = typeof users.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;
export type Record = typeof departmentRecords.$inferSelect;
export type InsertRecord = z.infer<typeof insertRecordSchema>;
