import { useReducer } from "react";
// import { useState } from "react";

const App = () => {

  const initialState = { count: 0 };
  // const [count, setCount] = useState(0);
  const [state, dispatch] = useReducer(reducerFunction, initialState)

  function reducerFunction(state, action) {
    if (action.type === "increment") {
      return { count: state.count + 1 }
    }
    else if (action.type === "decrement") {
      return { count: state.count - 1 }
    }

  }

  return (
    <div>
      <>
        <button onClick={() => dispatch({ type: "increment" })}>+</button>
        <h3>{state.count}</h3>
        <button onClick={() => dispatch({ type: "decrement" })}>-</button>

      </>


    </div>
  );
}

export default App;
