export type UserRole = 'Client' | 'Operator' | 'Agent' | 'Admin'

export type RequestStatus =
  | 'new'
  | 'assigned'
  | 'in_progress'
  | 'waiting'
  | 'escalated'
  | 'resolved'
  | 'closed'

export type RequestPriority = 'critical' | 'high' | 'normal' | 'low'

export interface SessionUser {
  id: number
  email: string
  fullName: string
  role: UserRole
  customerId: number | null
}

export const STATUS_LABELS: Record<RequestStatus, string> = {
  new: 'Новая',
  assigned: 'Назначена',
  in_progress: 'В работе',
  waiting: 'Ожидание',
  escalated: 'Эскалирована',
  resolved: 'Решена',
  closed: 'Закрыта',
}

export interface ApiErrorShape {
  statusCode?: number
  response?: { status?: number }
  data?: { statusMessage?: string }
}

export interface RequestItem {
  id: number
  title: string
  description: string
  status: RequestStatus
  priority: RequestPriority
  customerId: number
  categoryId: number
  authorId: number
  assigneeId: number | null
  createdAt: string
  updatedAt: string
}

export interface CommentItem {
  id: number
  requestId: number
  authorId: number
  content: string
  isInternal: boolean
  createdAt: string
}

export interface CustomerItem {
  id: number
  name: string
}

export interface CategoryItem {
  id: number
  name: string
}

export interface UserItem {
  id: number
  email: string
  fullName: string
  role: UserRole
  isActive: boolean
  customerId: number | null
}


export const PRIORITY_LABELS: Record<RequestPriority, string> = {
  critical: 'Критический',
  high: 'Высокий',
  normal: 'Обычный',
  low: 'Низкий',
}

export const ALLOWED_STATUS_TRANSITIONS: Record<RequestStatus, RequestStatus[]> = {
  new: ['assigned', 'in_progress', 'closed'],
  assigned: ['in_progress', 'waiting', 'escalated', 'closed'],
  in_progress: ['waiting', 'escalated', 'resolved', 'closed'],
  waiting: ['in_progress', 'escalated', 'resolved', 'closed'],
  escalated: ['in_progress', 'resolved', 'closed'],
  resolved: ['closed', 'in_progress'],
  closed: [],
}

export function canTransitionStatus(from: RequestStatus, to: RequestStatus): boolean {
  if (from === to) return true
  return ALLOWED_STATUS_TRANSITIONS[from].includes(to)
}