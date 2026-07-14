import { type FC } from 'react'

import { Route, RouterProvider, createBrowserRouter, createRoutesFromElements } from '@/libs'

const RouterStack = createBrowserRouter(
  createRoutesFromElements(
    <>
      <Route
        path="/"
        hydrateFallbackElement={<div>Loading...</div>}
        lazy={async () => {
          const { Home } = await import('@/pages/Home')
          return {
            Component: Home,
          }
        }}
      />

      <Route
        path="*"
        hydrateFallbackElement={<div>Loading...</div>}
        lazy={async () => {
          const { NotFound } = await import('@/pages/NotFound')
          return {
            Component: NotFound,
          }
        }}
      />
    </>,
  ),
)

const Router: FC = () => {
  return <RouterProvider router={RouterStack} />
}

export { Router }
