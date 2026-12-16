/**
 * The navigation guard in src/router/index.ts, on the real router.
 *
 * Security relevance: an unauthenticated visitor never reaches a console route,
 * a user without a viewer or admin role is sent to /unauthorised, and the
 * admin-only routes (alerts, blocked IPs, audit logs, settings) refuse viewers.
 * The guard returns its decision instead of calling the `next()` callback, which
 * vue-router 5 deprecates (VUE_ROUTER_R0025) ahead of removing it.
 */
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import type { MockInstance } from 'vitest'

const auth = {
  isAuthenticated: false,
  isAdmin: false,
  isViewer: false,
  user: null as { roles: string[] } | null,
}
vi.mock('@/stores/authStore', () => ({ useAuthStore: () => auth }))

import router from '@/router'

function signIn(role: 'none' | 'viewer' | 'admin') {
  auth.isAuthenticated = true
  auth.isAdmin = role === 'admin'
  auth.isViewer = role !== 'none'
  auth.user = { roles: role === 'none' ? [] : [`monitor_${role}`] }
}

describe('router navigation guard', () => {
  let warn: MockInstance

  beforeEach(async () => {
    Object.assign(auth, { isAuthenticated: false, isAdmin: false, isViewer: false, user: null })
    warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    await router.push('/unauthorised')
  })

  afterEach(() => {
    warn.mockRestore()
  })

  it('sends an unauthenticated visitor of a console route to /login', async () => {
    await router.push('/events')
    expect(router.currentRoute.value.path).toBe('/login')
  })

  it('lets a viewer reach a viewer route', async () => {
    signIn('viewer')
    await router.push('/events')
    expect(router.currentRoute.value.path).toBe('/events')
  })

  it('sends a viewer away from an admin-only route', async () => {
    signIn('viewer')
    await router.push('/alerts')
    expect(router.currentRoute.value.path).toBe('/unauthorised')
  })

  it('lets an admin reach an admin-only route', async () => {
    signIn('admin')
    await router.push('/alerts')
    expect(router.currentRoute.value.path).toBe('/alerts')
  })

  it('sends a signed-in user without a console role to /unauthorised', async () => {
    signIn('none')
    await router.push('/events')
    expect(router.currentRoute.value.path).toBe('/unauthorised')
  })

  it('sends a signed-in user away from /login', async () => {
    signIn('viewer')
    await router.push('/login')
    expect(router.currentRoute.value.path).toBe('/')
  })

  it('does not use the deprecated next() callback', async () => {
    signIn('viewer')
    await router.push('/events')
    expect(router.currentRoute.value.path).toBe('/events')
    const deprecations = warn.mock.calls.filter((args) => args.some((a) => /next\(\)|R0025/.test(String(a))))
    expect(deprecations).toEqual([])
  })
})
