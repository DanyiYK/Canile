import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter, Router, RouterContextProvider, RouterProvider } from 'react-router'
import Home from './pages/Home.tsx'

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
