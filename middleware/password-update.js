export default defineNuxtRouteMiddleware((to) => {
  if (import.meta.server) return

  const user = useState('auth_user')
  const claims = useState('auth_claims', () => ({ role: null, passwordUpdated: false }))

  if (!user.value || claims.value.role !== 'admin') return
  if (claims.value.passwordUpdated) return
  if (to.path === '/admin-password') return

  return navigateTo({
    path: '/admin-password',
    query: {
      redirect: to.fullPath,
    },
  })
})
