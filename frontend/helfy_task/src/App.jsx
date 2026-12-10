import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import {TasksList} from './TasksList.jsx'
import { TaskForm } from './TaskForm.jsx'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <TasksList />
      <TaskForm/>
    </>
  )
}

export default App
