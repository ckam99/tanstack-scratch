// src/routes/__root.tsx
/// <reference types="vite/client" />
import type { ReactNode } from 'react'
import {
  Outlet,
  createRootRoute,
  HeadContent,
  Scripts,
} from '@tanstack/react-router'

import appCss from '../styles/app.css?url'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      {
        charSet: 'utf-8',
      },
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1',
      },
      {
        title: 'TanStack Start Starter',
      },
    ],
    links:[{rel: 'stylesheet', href: appCss}]
  }),
  component: RootComponent,
   notFoundComponent: () => (
    <div className="h-screen w-screen flex flex-col items-center justify-center">
      <h1 className="mb-2 text-4xl font-bold ">
        404 | Page Not Found
      </h1>
      <p className="mb-8 text-center ">
        The page you are looking for does not exist.
      </p>
    </div>
  ),
})

function RootComponent() {
  return (
    <RootDocument>
      <Outlet />
    </RootDocument>
  )
}

function RootDocument({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html>
      <head>
        <HeadContent />
      </head>
      <body className="">
        {children}
        <Scripts />
      </body>
    </html>
  )
}