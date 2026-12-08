import { describe, it, expect } from 'vitest'
import { canTransitionStatus } from '../../shared/types/domain'
import { createRequestSchema, createCommentSchema } from '../../shared/utils/validation'

describe('Бизнес-правила статусов и Zod-валидация', () => {
  it('разрешает корректные переходы статусов заявки', () => {
    expect(canTransitionStatus('new', 'assigned')).toBe(true)
    expect(canTransitionStatus('assigned', 'in_progress')).toBe(true)
    expect(canTransitionStatus('in_progress', 'resolved')).toBe(true)
    expect(canTransitionStatus('resolved', 'closed')).toBe(true)
  })

  it('запрещает переходы из закрытого статуса и некорректные скачки', () => {
    expect(canTransitionStatus('closed', 'in_progress')).toBe(false)
    expect(canTransitionStatus('new', 'resolved')).toBe(false)
  })

  it('валидирует данные создания заявки и комментария', () => {
    expect(createRequestSchema.safeParse({ title: 'А', description: '123', categoryId: 1 }).success).toBe(false)
    expect(createRequestSchema.safeParse({
      title: 'Сбой CRM',
      description: 'Не открывается карточка клиента',
      priority: 'high',
      categoryId: 1,
    }).success).toBe(true)

    expect(createCommentSchema.safeParse({ requestId: 1, content: '' }).success).toBe(false)
  })
})

