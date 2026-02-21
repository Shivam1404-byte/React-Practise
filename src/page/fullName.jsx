import { useState } from "react";

export const Fullname = () => {
    const [firstName, setFirstname] = useState("")
    const [lastName, setLastname] = useState("")
    
    const fullName = firstName + " " + lastName 
    
    return (
        <>
            <div>
                <label>First Name : </label>
                <input type="text" value = {firstName} onChange={(e)=>setFirstname(e.target.value)}/>
            </div>
            <div>
                <label>Last Name : </label>
                <input type="text" value = {lastName} onChange={(e)=>setLastname(e.target.value)}/>
            </div>
            <div>
                <p>Your ticket to be issued to : {fullName}</p>
            </div>
        </>
    )
}