import './App.css'
import { useState } from 'react'
import type {Task} from "./types/task"
import TaskCard from './components/TaskCard'
import Calendar from './components/Calendar'

function App() {
  const [tasks] = useState<Task[]>([
    {
      id: "1",
      title: "kill",
      description:"xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
      completed: false
    }
  ])
  return (
    <>
     <div>
      <div className='task-container'>
        {tasks.map((task) => (
          <TaskCard key={task.id} task={task} />
        ))}
      </div>
     </div>
    </>
  )
}

export default App;
