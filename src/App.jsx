import { useState } from 'react'
import './index.css'
import AppRoutes from './routes'
import { BrowserRouter } from 'react-router-dom'

function App() {

const [userRole, setUserRole] = useState(() => {
  return localStorage.getItem("userRole") || "";
});

  return (
    <BrowserRouter>
     <AppRoutes />
    </BrowserRouter>
  )
}

export default App
