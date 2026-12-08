import { and, desc, eq, ilike, or } from 'drizzle-orm'
import { requests } from '../../db/schema'
import { db } from '../../utils/db'
import { requireUser } from '../../utils/session'

export default defineEventHandler(async (event) => {
  const user = requireUser(event)
  const query = getQuery(event)
  const q = typeof query.q === 'string' ? query.q.trim() : ''

  const conditions = []

  if (user.role === 'Client') {
    if (!user.customerId) return []
    conditions.push(eq(requests.customerId, user.customerId))
  }

  if (q) {
    conditions.push(
      or(
        ilike(requests.title, `%${q}%`),
        ilike(requests.description, `%${q}%`),
      ),
    )
  }

  return await db.query.requests.findMany({
    where: conditions.length ? and(...conditions) : undefined,
    orderBy: [desc(requests.createdAt)],
  })
})
