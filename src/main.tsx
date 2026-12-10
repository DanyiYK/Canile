import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router'
import '@/index.css'
import Home from '@/pages/Home.tsx'
import env from '@/utils/env.ts'

const ROUTER = createBrowserRouter([
  {
    path: "",
    element: <Home />
  }
])

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={ROUTER}></RouterProvider>
  </StrictMode>,
)
