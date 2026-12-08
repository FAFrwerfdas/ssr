const PUBLIC_PATHS = ['/', '/login', '/faq', '/help']

export default defineNuxtRouteMiddleware(async (to) => {
  const isPublic = PUBLIC_PATHS.includes(to.path) || to.path.startsWith('/articles')

  if (isPublic) return

  const { user, fetchMe } = useAuth()

  if (!user.value) {
    await fetchMe(true)
  }

  if (!user.value) {
    return navigateTo('/login', { replace: true })
  }

  if (to.path.startsWith('/admin') && user.value?.role !== 'Admin') {
    return navigateTo('/requests', { replace: true })
  }
})
