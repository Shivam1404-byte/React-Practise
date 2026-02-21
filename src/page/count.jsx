import { useState } from "react";

export const Count = ()=>{
    const [history, setHistory] = useState([0])
    const [currentIndex,setCurrentIndex] = useState(0)

    const count = history[currentIndex]

    const updateCount = (newValue) => {
        setHistory(prev => {
            const sliced = prev.slice(0, currentIndex+1);
            return [...sliced, newValue]
        })

        setCurrentIndex((prev)=> prev+1)
    }

    const handleSubmit = ()=>{
        updateCount(count + 1)
        setCurrentIndex((currentIndex)=> currentIndex+1)
    }

    const handleSubmitdecre = ()=>{
        if(count > 0){
            updateCount(count - 1)
        }
        setCurrentIndex((currentIndex)=> currentIndex+1)
    }

    const handleChange = (e)=>{
        const value = Number(e.target.value)
        const safeValue = isNaN(value)? 0:value

        updateCount(safeValue)
    }

    const handleUndo = (e) => {
        setCurrentIndex(prev => (prev > 0 ? prev -1 : prev))
    }
    
    return (
        <>
            <input type="number" value={count} onChange={handleChange}/>
            <button onClick={handleSubmit}>Increment</button>
            <button onClick={handleSubmitdecre}>decrement</button>
            <button onClick={(e)=>{Number()}}>Clear</button>
            <button onClick={handleUndo}>Undo</button>
            <h3>History Log :</h3>
            <div>
                {history.map((cnt,index) => (
                    <p key={index}>{cnt}</p>
                ))}
            </div>
        </>
    )
}