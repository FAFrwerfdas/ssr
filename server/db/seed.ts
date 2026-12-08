import { db } from '../utils/db'
import { customers, users, categories, requests, comments } from './schema'
import bcrypt from 'bcryptjs'

async function seed() {
  console.log('Запуск сидирования базы данных...')

  const passwordHash = await bcrypt.hash('password123', 10)

  const [vector, omega] = await db.insert(customers).values([
    { name: 'АО «Вектор»', inn: '7701234567', contactEmail: 'support@vector.ru' },
    { name: 'ООО «Омега-Тех»', inn: '7709876543', contactEmail: 'it@omega.ru' },
  ]).returning()

  const [_admin, operator, agent1, _agentInactive, client1, client2] = await db.insert(users).values([
    {
      email: 'admin@workflow.ru',
      passwordHash,
      fullName: 'Администратор Системы',
      role: 'Admin',
      isActive: true,
    },
    {
      email: 'operator@workflow.ru',
      passwordHash,
      fullName: 'Елена Оператор',
      role: 'Operator',
      isActive: true,
    },
    {
      email: 'agent@workflow.ru',
      passwordHash,
      fullName: 'Брунгильда Б.',
      role: 'Agent',
      isActive: true,
    },
    {
      email: 'inactive@workflow.ru',
      passwordHash,
      fullName: 'Иван Уволенный',
      role: 'Agent',
      isActive: false,
    },
    {
      email: 'client@vector.ru',
      passwordHash,
      fullName: 'Алексей Клиентов',
      role: 'Client',
      isActive: true,
      customerId: vector!.id,
    },
    {
      email: 'client@omega.ru',
      passwordHash,
      fullName: 'Мария Смирнова',
      role: 'Client',
      isActive: true,
      customerId: omega!.id,
    },
  ]).returning()

  const [crmCat, accessCat, bugCat] = await db.insert(categories).values([
    { name: 'Проблемы с CRM', description: 'Ошибки доступа и работы в CRM-системе' },
    { name: 'Учётные записи и права', description: 'Сброс паролей, выдача ролей' },
    { name: 'Технический сбой', description: 'Критические инциденты инфраструктуры' },
  ]).returning()

  const [req1] = await db.insert(requests).values([
    {
      title: 'Не работает доступ к CRM',
      description: 'При попытке входа в корпоративную CRM возникает ошибка 403.',
      status: 'in_progress',
      priority: 'high',
      customerId: vector!.id,
      categoryId: crmCat!.id,
      authorId: client1!.id,
      assigneeId: agent1!.id,
    },
    {
      title: 'Создать учётную запись новому сотруднику',
      description: 'Нужен доступ к почте и трекеру задач с понедельника.',
      status: 'new',
      priority: 'normal',
      customerId: vector!.id,
      categoryId: accessCat!.id,
      authorId: client1!.id,
      assigneeId: null,
    },
    {
      title: 'Падает выгрузка отчётов в PDF',
      description: 'У клиентов ООО «Омега-Тех» зависает генерация актов.',
      status: 'escalated',
      priority: 'critical',
      customerId: omega!.id,
      categoryId: bugCat!.id,
      authorId: client2!.id,
      assigneeId: agent1!.id,
    },
  ]).returning()

  await db.insert(comments).values([
    {
      requestId: req1!.id,
      authorId: agent1!.id,
      content: 'Взяла заявку в работу, проверяю права группы в Active Directory.',
      isInternal: false,
    },
    {
      requestId: req1!.id,
      authorId: operator!.id,
      content: 'Внутренняя заметка: клиент звонил на горячую линию, просил ускорить.',
      isInternal: true,
    },
  ])

  console.log('Сидирование успешно завершено! Пароль для всех аккаунтов: password123')
  process.exit(0)
}

seed().catch((err) => {
  console.error('Ошибка сидирования:', err)
  process.exit(1)
})