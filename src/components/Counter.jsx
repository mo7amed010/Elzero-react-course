import { useState } from "react";
import "./counter.css"

function Counter(){
      const [counter , setCounter] = useState(0);
      const [isVisible , setVisible] = useState(true);

      let countClass = 'zero'

      if (counter > 0)
        countClass = 'positive'
      else if (counter < 0)
        countClass = 'negative'
    return (
        <div className="counter">
            {isVisible ? <p className={`counter-value ${countClass}`} >counter: {counter}</p> : null}
            <div className="counter-actions">
                <button type="button" className="counter-increase" disabled={counter >= 10} onClick={()=> setCounter(counter + 1)}>Increase</button>
                <button type="button" className="counter-decrease" disabled={counter === 0} onClick={()=> setCounter(counter - 1)}>Decrease</button>
                <button type="button" className="counter-decrease"  onClick={()=> setCounter(0)} disabled={counter === 0}>Reset</button>

                <button type="button" className="counter-toggle" aria-expanded={isVisible} onClick={()=> setVisible(!isVisible)}>{isVisible ? "Hide" : "Show"}</button>
            </div>
        </div>
    )
}
export default Counter;