import '@/index.css'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router'
import MainLayout from './layouts/MainLayout'
import AddDog from './pages/AddDogPage'
import HomePage from './pages/HomePage'
import EditDogPage from './pages/EditDogPage'
import NotFoundPage from './pages/NotFoundPage'

const ROUTER = createBrowserRouter([
  {
    path: "",
    element: <MainLayout />,
    children: [
      {
        path: "",
        element: <HomePage />
      },
      {
        path: "/dogs/new",
        element: <AddDog />
      },
      {
        path: "/dogs/:id",
        element: <EditDogPage />
      }
    ]
  },
  {
    path: "*",
    element: <NotFoundPage />
  }
])

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={ROUTER}></RouterProvider>
  </StrictMode>,
)
