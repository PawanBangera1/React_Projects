import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Login from './components/Login'
import DashBoard from './components/DashBoard'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="App bg-amber-300"> 
        <Login />
        <DashBoard />
    </div>
  )
}

export default App
