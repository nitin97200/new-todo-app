import { useState } from "react";
import "./Todo.css"
const Todo = () => {
    const [inpValue, setInpValue] = useState("nitin")
    const handleChange = (e) => {
        setInpValue(e.target.value)
    }
    const handleClick = () => {
        console.log(inpValue)
        setInpValue("")

    }
    return (
        <div>
            <div className="todo-main">
                <div className="todo-head">
                    <input placeholder="Enter a todo" value={inpValue} onChange={handleChange} />
                    <button onClick={() => handleClick()} type="submit">save</button>
                    <p>{inpValue}</p>
                </div>
            </div>
        </div>
    )
}

export default Todo;