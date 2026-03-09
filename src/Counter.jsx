import { useState } from "react"

export default function Counter(){
    const [count , setCount] = useState(0);

    const handleAdd = () =>{
        const newCount = count + 1;
        setCount(newCount);
    }
    const handleRemove = () =>{
        if(count > 0){
            const removeAdd = count - 1 ;
            setCount(removeAdd);
        }
        
        
    }

    const countStyle = {
        border: '1px solid red',
        padding: '40px',
        borderRadius: '20px' 
    }
    return (
        <div style={countStyle}>
            <h4>Count : {count}</h4>
            <button onClick={handleAdd}>Click Add</button>
            <button onClick={handleRemove}>Remove Add</button>
        </div>
    )
}