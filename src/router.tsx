// src/router.tsx
import { createRouter, ErrorComponent } from '@tanstack/react-router'
import type { ErrorComponentProps } from '@tanstack/react-router'
import { routeTree } from './routeTree.gen'

export function getRouter() {
  const router = createRouter({
    routeTree,
    scrollRestoration: true,
    defaultErrorComponent: CustomErrorComponent,
  })

  return router
}

function CustomErrorComponent({ error, reset }: ErrorComponentProps) {
  return <ErrorComponent error={error} />
}