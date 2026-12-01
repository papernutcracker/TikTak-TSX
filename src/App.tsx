import { Board } from "./components/Board"
import { Button } from "./components/Button"
import { Turn } from "./components/Turn"
import { ThemeToggle } from "./components/ThemeToggle"

function App() {

  return (
    <div className="game">
      <ThemeToggle />
      <h1 className="title">Гра христики-нулики </h1>
      
      <Turn />
      <Board />
      <Button/>
    </div>
  )
}

export default App
