import "./index.css"
import {useState} from "react"
function App(){

const [count,setCount] = useState(0);

function increase(){
    setCount(count+1);
}

function decrease(){
    setCount(count-1);
}

function reset(){
    setCount(0);
}


function increaseBy10(){
    setCount(count+10);
}
return (
  <>
  <h1>{count}</h1>
  <button onClick={increase}>Increase</button>
  <button onClick={decrease}>Decrease</button>
  <button onClick={reset}>Reset</button>
  <button onClick={increaseBy10}>Increase the value by 10</button>

  </>
)
}

export default App