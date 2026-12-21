import { useState } from 'react'
import Counter from './components/Counter'
import TodoList from './components/TodoList'
import SearchFilter from './components/SearchFilter'
import reactLogo from './assets/react.svg'
import './App.css'

function App() {
  const [step, setStep] = useState(1)

  return (
    <div className="page">
      <header className="hero">
        <img src={reactLogo} className="logo" alt="React logo" />
        <div>
          <h1>React Practice</h1>
          <p>
            Exercises built with React and Vite while sharpening hooks, state
            and component patterns.
          </p>
        </div>
      </header>

      <main className="grid">
        <Counter step={step} onStepChange={setStep} />
        <TodoList />
        <SearchFilter />
      </main>

      <footer className="footer">
        <p>Built by Bongomin Ronald</p>
      </footer>
    </div>
  )
}

export default App
