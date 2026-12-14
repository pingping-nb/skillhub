import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it, vi } from 'vitest'

vi.mock('@tanstack/react-router', () => ({
  Link: ({ children, to, className }: { children: unknown; to: string; className?: string }) =>
    createElement('a', { href: to, className }, children as never),
}))

vi.mock('react-i18next', async () => {
  const actual = await vi.importActual<typeof import('react-i18next')>('react-i18next')
  return {
    ...actual,
    useTranslation: () => ({
      t: (key: string) => key,
      i18n: { language: 'en' },
    }),
  }
})

vi.mock('@/features/auth/use-auth', () => ({
  useAuth: () => ({
    user: null,
  }),
}))

import { DashboardSidebar, SIDEBAR_GROUPS } from './dashboard'

describe('DashboardSidebar mobile responsiveness', () => {
  it('renders a collapsible mobile menu toggle button showing the active item', () => {
    const html = renderToStaticMarkup(
      createElement(DashboardSidebar, {
        groups: SIDEBAR_GROUPS,
        user: {
          userId: 'u-1',
          displayName: 'Alice',
          email: 'alice@example.com',
          platformRoles: [],
        } as never,
        t: ((key: string) => key) as never,
        pathname: '/dashboard/skills',
      }),
    )

    expect(html).toContain('aria-expanded="false"')
    expect(html).toContain('lg:hidden')
    expect(html).toContain('sidebar.mySkills')
  })
})
