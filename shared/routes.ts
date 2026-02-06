import { z } from 'zod';
import { insertUserSchema, insertRecordSchema, departmentRecords } from './schema';

export const errorSchemas = {
  unauthorized: z.object({ message: z.string() }),
  forbidden: z.object({ message: z.string() }),
  notFound: z.object({ message: z.string() }),
};

export const api = {
  auth: {
    login: {
      method: 'POST' as const,
      path: '/api/login',
      input: z.object({
        username: z.string(),
        password: z.string(),
      }),
      responses: {
        200: insertUserSchema.omit({ password: true }),
        401: errorSchemas.unauthorized,
      },
    },
    logout: {
      method: 'POST' as const,
      path: '/api/logout',
      responses: {
        200: z.object({ message: z.string() }),
      },
    },
    me: {
      method: 'GET' as const,
      path: '/api/user',
      responses: {
        200: insertUserSchema.omit({ password: true }).nullable(),
      },
    },
  },
  records: {
    list: {
      method: 'GET' as const,
      path: '/api/records',
      responses: {
        200: z.array(z.custom<typeof departmentRecords.$inferSelect>()),
        403: errorSchemas.forbidden,
      },
    },
  },
};

export type LoginInput = z.infer<typeof api.auth.login.input>;
export type UserResponse = z.infer<typeof api.auth.login.responses[200]>;
