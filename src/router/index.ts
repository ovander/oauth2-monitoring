import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/authStore'
import { useLogger } from '@/utils/logger'

const log = useLogger('router')

// Route meta type augmentation
declare module 'vue-router' {
  interface RouteMeta {
    guest?: boolean          // unauthenticated access allowed
    requiresAuth?: boolean   // any authenticated user with viewer or admin role
    requiresAdmin?: boolean  // full write access required (implies requiresAuth)
  }
}

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    // ── Public / unauthenticated ───────────────────────────────────────────────
    // Login is a sign-in screen that hands off to the BFF (/bff/login); the OAuth
    // flow and callback are handled entirely server-side, so there is no /callback.
    { path: '/login',       name: 'login',       component: () => import('@/views/LoginView.vue'),       meta: { guest: true } },
    // NOTE: no guest:true — authenticated users with wrong roles land here,
    // so marking it guest would cause an infinite redirect loop.
    { path: '/unauthorised', name: 'unauthorised', component: () => import('@/views/UnauthorisedView.vue') },

    // ── Viewer routes (read-only — monitor_viewer, monitor_admin, admin) ───────
    { path: '/',          name: 'dashboard',  component: () => import('@/views/DashboardView.vue'),  meta: { requiresAuth: true } },
    { path: '/events',    name: 'events',     component: () => import('@/views/EventsView.vue'),     meta: { requiresAuth: true } },
    { path: '/threats',   name: 'threats',    component: () => import('@/views/ThreatsView.vue'),    meta: { requiresAuth: true } },
    { path: '/sessions',  name: 'sessions',   component: () => import('@/views/SessionsView.vue'),   meta: { requiresAuth: true } },
    { path: '/tokens',    name: 'tokens',     component: () => import('@/views/TokensView.vue'),     meta: { requiresAuth: true } },
    { path: '/reports',   name: 'reports',    component: () => import('@/views/ReportsView.vue'),    meta: { requiresAuth: true } },
    { path: '/geo',       name: 'geo',        component: () => import('@/views/GeoView.vue'),        meta: { requiresAuth: true } },
    // Socrate A4: the access-policy decision log. Read-only (monitoring:read);
    // the rules themselves are edited in the admin console.
    { path: '/policy-decisions', name: 'policy-decisions', component: () => import('@/views/PolicyDecisionsView.vue'), meta: { requiresAuth: true } },

    // ── Admin routes (write access — monitor_admin, admin only) ───────────────
    { path: '/alerts',      name: 'alerts',      component: () => import('@/views/AlertsView.vue'),      meta: { requiresAuth: true, requiresAdmin: true } },
    { path: '/blocked-ips', name: 'blocked-ips', component: () => import('@/views/BlockedIPsView.vue'),  meta: { requiresAuth: true, requiresAdmin: true } },
    { path: '/audit-logs',  name: 'audit-logs',  component: () => import('@/views/AuditLogsView.vue'),   meta: { requiresAuth: true, requiresAdmin: true } },
    { path: '/settings',    name: 'settings',    component: () => import('@/views/SettingsView.vue'),    meta: { requiresAuth: true, requiresAdmin: true } },
  ]
})

// The guard returns its decision (a path redirects, true proceeds) instead of calling
// the `next()` callback, which vue-router 5 deprecates.
router.beforeEach((to) => {
  const authStore = useAuthStore()

  log.debug(`navigating to "${String(to.name)}" | auth=${authStore.isAuthenticated} | roles=${JSON.stringify(authStore.user?.roles ?? [])}`)

  // Authentication + role checks
  if (to.meta.requiresAuth) {
    if (!authStore.isAuthenticated) {
      log.debug('not authenticated — redirecting to /login')
      return '/login'
    }

    const userRoles = authStore.user?.roles ?? []

    // requiresAdmin routes need full write access (block IPs, manage rules, etc.)
    // All other requiresAuth routes only need viewer access (read-only dashboards).
    if (to.meta.requiresAdmin) {
      log.debug(`admin check — userRoles=${JSON.stringify(userRoles)} pass=${authStore.isAdmin}`)
      if (!authStore.isAdmin) {
        log.warn('admin access required — redirecting to /unauthorised')
        return '/unauthorised'
      }
    } else {
      log.debug(`viewer check — userRoles=${JSON.stringify(userRoles)} pass=${authStore.isViewer}`)
      if (!authStore.isViewer) {
        log.warn('access denied (no viewer or admin role) — redirecting to /unauthorised')
        return '/unauthorised'
      }
    }
  }

  // Authenticated users have no reason to sit on the login screen.
  if (to.name === 'login' && authStore.isAuthenticated) {
    log.debug('authenticated user on login page — redirecting to /')
    return '/'
  }

  return true
})

export default router
