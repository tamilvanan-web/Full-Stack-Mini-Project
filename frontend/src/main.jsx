import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Dashboard from './Dashboard.jsx'
import NotFound from './NotFound.jsx'
import Register from './Register.jsx'

const router = createBrowserRouter([{
  path:"/",
  Component:App
},{
  path:"/dashboard",
  Component:Dashboard
},{
  path:"/register",
  Component:Register
},{
  path:"*",
  Component:NotFound
}]);

createRoot(document.getElementById('root')).render(

  <StrictMode>
   <RouterProvider router={router}/>
  </StrictMode>,
)
