import { useState } from "react"


const App = () => {

  const [Num, setNum] = useState(0)

  function Increase() {
    setNum(Num + 1)
    console.log(Num);
  }

  function Decrease() {
    setNum(Num - 1)
    console.log(Num);
  }

  function Increase5() {
    setNum(Num + 5)
    console.log(Num);
  }
  
  return (
    <div>
      <h1>{Num}</h1>
      <button onClick={Increase}>Increase</button>
      <button onClick={Decrease}>Decrease</button>
      <button onClick={Increase5}>Increase 5</button>
    </div>
  )
}

export default App
