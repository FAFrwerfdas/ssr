import { eq } from 'drizzle-orm'
import { requests, users } from '../../db/schema'
import { db } from '../../utils/db'
import { requireUser } from '../../utils/session'
import { updateRequestSchema } from '../../../shared/utils/validation'
import { canTransitionStatus } from '../../../shared/types/domain'

export default defineEventHandler(async (event) => {
  const user = requireUser(event)
  const id = Number(getRouterParam(event, 'id'))

  if (!Number.isInteger(id) || id <= 0) {
    throw createError({ statusCode: 400, statusMessage: 'Некорректный ID заявки' })
  }

  const existing = await db.query.requests.findFirst({
    where: eq(requests.id, id),
  })

  if (!existing) {
    throw createError({ statusCode: 404, statusMessage: 'Заявка не найдена' })
  }

  if (user.role === 'Client' && existing.customerId !== user.customerId) {
    throw createError({ statusCode: 403, statusMessage: 'Нет доступа к чужой заявке' })
  }

  const body = await readBody(event)
  const parsed = updateRequestSchema.safeParse(body)

  if (!parsed.success) {
    throw createError({
      statusCode: 400,
      statusMessage: parsed.error.issues[0]?.message || 'Ошибка валидации',
    })
  }

    if (
    parsed.data.expectedUpdatedAt &&
    new Date(existing.updatedAt).toISOString() !== parsed.data.expectedUpdatedAt
  ) {
    throw createError({
      statusCode: 409,
      statusMessage: 'Конфликт изменений: заявка уже была обновлена другим пользователем',
    })
  }


  if (user.role === 'Client') {
    if (parsed.data.assigneeId !== undefined) {
      throw createError({ statusCode: 403, statusMessage: 'Клиент не может назначать исполнителя' })
    }
    if (parsed.data.status && parsed.data.status !== 'closed') {
      throw createError({ statusCode: 403, statusMessage: 'Клиент может только закрыть заявку' })
    }
  }

  if (parsed.data.status && !canTransitionStatus(existing.status, parsed.data.status)) {
    throw createError({
      statusCode: 422,
      statusMessage: `Недопустимый переход статуса: ${existing.status} -> ${parsed.data.status}`,
    })
  }

  if (parsed.data.assigneeId !== undefined && parsed.data.assigneeId !== null) {
    const assignee = await db.query.users.findFirst({
      where: eq(users.id, parsed.data.assigneeId),
    })

    if (!assignee) {
      throw createError({ statusCode: 404, statusMessage: 'Исполнитель не найден' })
    }
    if (!assignee.isActive) {
      throw createError({
        statusCode: 422,
        statusMessage: 'Нельзя назначить деактивированного пользователя исполнителем',
      })
    }
    if (assignee.role === 'Client') {
      throw createError({
        statusCode: 422,
        statusMessage: 'Клиент не может быть исполнителем заявки',
      })
    }
  }

  const [updated] = await db
    .update(requests)
    .set({
      ...parsed.data,
      updatedAt: new Date(),
    })
    .where(eq(requests.id, id))
    .returning()

  return updated
})
