import { z } from 'zod'

const statusValues = [
  'new',
  'assigned',
  'in_progress',
  'waiting',
  'escalated',
  'resolved',
  'closed',
] as const

const priorityValues = ['critical', 'high', 'normal', 'low'] as const

export const loginSchema = z.object({
  email: z.string().email('Введите корректный email'),
  password: z.string().min(6, 'Минимум 6 символов'),
})

export const createRequestSchema = z.object({
  title: z.string().min(3, 'Заголовок должен быть не короче 3 символов').max(200),
  description: z.string().min(5, 'Опишите проблему подробнее'),
  priority: z.enum(priorityValues).default('normal'),
  categoryId: z.number().int().positive(),
  customerId: z.number().int().positive().optional(),
})

export const updateRequestSchema = z.object({
  expectedUpdatedAt: z.string().optional(),
  title: z.string().min(3).max(200).optional(),
  description: z.string().min(5).optional(),
  status: z.enum(statusValues).optional(),
  priority: z.enum(priorityValues).optional(),
  assigneeId: z.number().int().positive().nullable().optional(),
})

export const createCommentSchema = z.object({
  requestId: z.number().int().positive(),
  content: z.string().min(1, 'Комментарий не может быть пустым'),
  isInternal: z.boolean().optional().default(false),
})