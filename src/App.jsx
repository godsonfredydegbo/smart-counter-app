import { useState } from "react"
import Button from "./../components/Button"

function App() {
  const [count, setCount] = useState(0);
  const [color, setColor] = useState("black")

  const increment = () => setCount (count + 1);
  const decrement = () => setCount (count - 1);
  const reset = () => setCount (0);

  function handleColorChange(e) {
    setColor(e.target.value)
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-6 bg-base-200">
      <h1
        className="text-6xl font-bold transition-all duration-300"
        style={{color}}
      >
        {count}
      </h1>

      {count > 10 && (
        <p className="text-red-500 font-semibold animate-bounce">
          trop élevé
        </p>
      )}

      <div className="flex gap-4">
        <Button text="+" onClick={increment} />
        <Button text="-" onClick={decrement} />
        <Button text="reset" onClick={reset} />
      </div>

      <input 
        type="text"
        placeholder="ex: red, blue, #ff0000"
        className="input input-bordered w-64 text-center" 
        onChange={handleColorChange}
      />
    </div>
  )
}

export default App
