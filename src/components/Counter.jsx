import React , {useReducer} from 'react'


const reducer=(state, action)=>{
    
}


 const Counter = () => {
    const initailState={count:0}

    const[state,dispatch]=useReducer(reducer,initailState)

  return (
    <div>
        <p>Count : {state.count}</p>
        <button onClick={()=>dispatch()}>-</button>
        <button onClick={()=>dispatch()}>reset</button>
        <button onClick={()=>dispatch({type:"increment"})}>+</button>
    </div>
  )
}

export default Counter