import { requests } from '../../db/schema'
import { db } from '../../utils/db'
import { requireUser } from '../../utils/session'
import { createRequestSchema } from '../../../shared/utils/validation'

export default defineEventHandler(async (event) => {
  const user = requireUser(event)
  const body = await readBody(event)
  const parsed = createRequestSchema.safeParse(body)

  if (!parsed.success) {
    throw createError({
      statusCode: 400,
      statusMessage: parsed.error.issues[0]?.message || 'Ошибка валидации',
    })
  }

  const targetCustomerId = user.role === 'Client' ? user.customerId : parsed.data.customerId
  if (!targetCustomerId) {
    throw createError({ statusCode: 400, statusMessage: 'Не указана организация-клиент' })
  }

  const [created] = await db
    .insert(requests)
    .values({
      title: parsed.data.title,
      description: parsed.data.description,
      priority: parsed.data.priority,
      categoryId: parsed.data.categoryId,
      customerId: targetCustomerId,
      authorId: user.id,
      status: 'new',
    })
    .returning()

  setResponseStatus(event, 201)
  return created
})
