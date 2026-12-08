import { asc, eq } from 'drizzle-orm'
import { comments, requests } from '../../db/schema'
import { db } from '../../utils/db'
import { requireUser } from '../../utils/session'

export default defineEventHandler(async (event) => {
  const user = requireUser(event)
  const id = Number(getRouterParam(event, 'id'))

  if (!Number.isInteger(id) || id <= 0) {
    throw createError({ statusCode: 400, statusMessage: 'Некорректный ID заявки' })
  }

  const request = await db.query.requests.findFirst({
    where: eq(requests.id, id),
  })

  if (!request) {
    throw createError({ statusCode: 404, statusMessage: 'Заявка не найдена' })
  }

  if (user.role === 'Client' && request.customerId !== user.customerId) {
    throw createError({ statusCode: 403, statusMessage: 'Нет доступа к чужой заявке' })
  }

  const allComments = await db.query.comments.findMany({
    where: eq(comments.requestId, id),
    orderBy: [asc(comments.createdAt)],
  })

  const visibleComments =
    user.role === 'Client' ? allComments.filter((c) => !c.isInternal) : allComments

  return { request, comments: visibleComments }
})
