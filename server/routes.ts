import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import session from "express-session";
import passport from "passport";
import { Strategy as LocalStrategy } from "passport-local";
import { scrypt, randomBytes, timingSafeEqual } from "crypto";
import { promisify } from "util";

const scryptAsync = promisify(scrypt);

async function hashPassword(password: string) {
  const salt = randomBytes(16).toString("hex");
  const buf = (await scryptAsync(password, salt, 64)) as Buffer;
  return `${buf.toString("hex")}.${salt}`;
}

async function comparePassword(supplied: string, stored: string) {
  const [hashed, salt] = stored.split(".");
  const hashedBuf = Buffer.from(hashed, "hex");
  const suppliedBuf = (await scryptAsync(supplied, salt, 64)) as Buffer;
  return timingSafeEqual(hashedBuf, suppliedBuf);
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Session setup
  app.use(
    session({
      secret: process.env.SESSION_SECRET || "default_secret_for_dev",
      resave: false,
      saveUninitialized: false,
      cookie: {
        secure: process.env.NODE_ENV === "production",
      },
    })
  );

  app.use(passport.initialize());
  app.use(passport.session());

  passport.use(
    new LocalStrategy(async (username, password, done) => {
      try {
        const user = await storage.getUserByUsername(username);
        if (!user || !(await comparePassword(password, user.password))) {
          return done(null, false);
        }
        return done(null, user);
      } catch (err) {
        return done(err);
      }
    })
  );

  passport.serializeUser((user: any, done) => {
    done(null, user.id);
  });

  passport.deserializeUser(async (id: number, done) => {
    try {
      const user = await storage.getUser(id);
      done(null, user);
    } catch (err) {
      done(err);
    }
  });

  // Auth Routes
  app.post(api.auth.login.path, (req, res, next) => {
    passport.authenticate("local", (err: any, user: any, info: any) => {
      if (err) return next(err);
      if (!user) return res.status(401).json({ message: "Invalid credentials" });
      req.logIn(user, (err) => {
        if (err) return next(err);
        const { password, ...userWithoutPassword } = user;
        res.json(userWithoutPassword);
      });
    })(req, res, next);
  });

  app.post(api.auth.logout.path, (req, res, next) => {
    req.logout((err) => {
      if (err) return next(err);
      res.json({ message: "Logged out successfully" });
    });
  });

  app.get(api.auth.me.path, (req, res) => {
    if (!req.isAuthenticated()) return res.json(null);
    const { password, ...userWithoutPassword } = req.user as any;
    res.json(userWithoutPassword);
  });

  // Data Routes
  app.get(api.records.list.path, async (req, res) => {
    if (!req.isAuthenticated()) {
      return res.status(403).json({ message: "Unauthorized" });
    }

    const user = req.user as any;
    let records;

    if (user.role === "admin") {
      records = await storage.getRecords();
    } else {
      // Data Isolation: Only return records matching user's department/role
      records = await storage.getRecordsByDepartment(user.role);
    }

    res.json(records);
  });

  // Seed Data
  await seedDatabase();

  return httpServer;
}

async function seedDatabase() {
  const existingUsers = await storage.getUserByUsername("admin_user");
  if (existingUsers) return;

  const hashedPassword = await hashPassword("pass");

  // Create Users
  await storage.createUser({ username: "admin_user", password: hashedPassword, role: "admin" });
  await storage.createUser({ username: "academics_user", password: hashedPassword, role: "academics" });
  await storage.createUser({ username: "exams_user", password: hashedPassword, role: "exams" });
  await storage.createUser({ username: "finance_user", password: hashedPassword, role: "finance" });

  // Create Data Records
  const records = [
    // Academics
    { department: "academics", title: "Course Syllabus 2024", content: "Updated syllabus for all departments.", sensitivityLevel: "public" },
    { department: "academics", title: "Faculty List", content: "Contact details of all faculty members.", sensitivityLevel: "internal" },
    { department: "academics", title: "Research Grants", content: "Confidential research grant allocations.", sensitivityLevel: "confidential" },
    { department: "academics", title: "Student Enrollment Data", content: "List of all students enrolled in the current semester.", sensitivityLevel: "internal" },
    { department: "academics", title: "Academic Calendar", content: "Important dates for holidays and events.", sensitivityLevel: "public" },
    { department: "academics", title: "Library Resource Guide", content: "Guide to digital and physical library resources.", sensitivityLevel: "public" },
    { department: "academics", title: "Faculty Training Workshop", content: "Confidential training materials for new faculty members.", sensitivityLevel: "restricted" },
    { department: "academics", title: "Course Feedback Analysis", content: "Summary of student feedback for current semester courses.", sensitivityLevel: "internal" },
    { department: "academics", title: "Internship Program Details", content: "Details of internship opportunities for students.", sensitivityLevel: "public" },
    { department: "academics", title: "Departmental Meeting Minutes", content: "Confidential minutes from the last departmental meeting.", sensitivityLevel: "confidential" },
    
    // Exams
    { department: "exams", title: "Final Exam Schedule", content: "Dates and timings for end-semester exams.", sensitivityLevel: "public" },
    { department: "exams", title: "Student Grades - Sem 3", content: "Confidential student performance data.", sensitivityLevel: "restricted" },
    { department: "exams", title: "Question Paper Bank", content: "Secure repository of upcoming exam papers.", sensitivityLevel: "restricted" },
    { department: "exams", title: "Internal Assessment Marks", content: "Record of marks obtained in internal assessments.", sensitivityLevel: "restricted" },
    { department: "exams", title: "Exam Result Analysis", content: "Statistical analysis of overall performance.", sensitivityLevel: "internal" },
    { department: "exams", title: "Revaluation Request Status", content: "Current status of revaluation applications.", sensitivityLevel: "internal" },
    { department: "exams", title: "Hall Ticket Generation Info", content: "Process and deadlines for hall ticket generation.", sensitivityLevel: "public" },
    { department: "exams", title: "Invigilation Duty List", content: "Schedule of faculty members assigned for invigilation.", sensitivityLevel: "internal" },
    { department: "exams", title: "Exam Malpractice Records", content: "Secure records of reported malpractice incidents.", sensitivityLevel: "restricted" },
    { department: "exams", title: "Graduation Eligibility List", content: "Preliminary list of students eligible for graduation.", sensitivityLevel: "internal" },

    // Finance
    { department: "finance", title: "Q1 Budget Report", content: "Summary of Q1 expenses and revenue.", sensitivityLevel: "internal" },
    { department: "finance", title: "Tuition Fee Collection", content: "Status of fee payments by students.", sensitivityLevel: "confidential" },
    { department: "finance", title: "Staff Payroll", content: "Salary details for all employees.", sensitivityLevel: "restricted" },
    { department: "finance", title: "Investment Portfolio", content: "Details of long-term investments and returns.", sensitivityLevel: "restricted" },
    { department: "finance", title: "Maintenance Expenses", content: "Quarterly expenditure on infrastructure maintenance.", sensitivityLevel: "internal" },
    { department: "finance", title: "Scholarship Disbursement", content: "Record of scholarships awarded and disbursed.", sensitivityLevel: "confidential" },
    { department: "finance", title: "Vendor Payment Status", content: "Current status of outstanding vendor invoices.", sensitivityLevel: "internal" },
    { department: "finance", title: "Annual Audit Preparation", content: "Confidential documents for the upcoming annual audit.", sensitivityLevel: "restricted" },
    { department: "finance", title: "Fixed Asset Register", content: "Inventory and valuation of all institutional assets.", sensitivityLevel: "internal" },
    { department: "finance", title: "Procurement Request Log", content: "Summary of recent purchase requests from departments.", sensitivityLevel: "internal" },
  ];

  for (const record of records) {
    await storage.createRecord(record);
  }
}
