import { useState } from "react";
import Counter from "./Counter";
import ChildComponent from "./ChildComponent";

const App = () => {

  const [count, setCount] = useState(0);

  console.log("App Component Rendered");  

  return (
    <div className="flex flex-col items-center justify-center gap-4">
      <ChildComponent/>
      <Counter count={count} setCount={setCount}/>
    </div>
  )
}

export default App;
