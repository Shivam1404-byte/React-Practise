import { useState } from "react"
import './Form.css'

export default function ControlledForm() {
    const [firstName, setFirstName] = useState("")
    const [lastName, setLastName] = useState("")
    const [email,setEmail] = useState("")
    const [isValid,setIsValid] = useState(true)

    
    const validateMail = (emailValue)=>{
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        return emailRegex.test(emailValue)
    }

    const validateName = (nameValue) => {
        const nameRegex = /^[a-zA-Z\s]+$/
        return nameRegex.test(nameValue)
    }

    const handleBlur = () => {
        setIsValid(validateMail(email))
    }
  return (
    <form>
        <label>First Name : </label>
        <input type="text" value={firstName} onChange={(e)=>{setFirstName(e.target.value)}} 
        placeholder="Enter your first Name"/><br/>
        <label>Last Name : </label>
        <input type="text" value={lastName} onChange={(e)=>{setLastName(e.target.value)}} 
        placeholder="Enter your last Name"/><br/>
        <label>Email : </label>
        <input type="text" value={email} onChange={(e)=>{setEmail(e.target.value)}}
         placeholder="Enter your Email"
         onBlur={handleBlur}
         className={isValid? 'valid-input': 'invalid-input'}
         /><br/> 
         {!isValid && <p className="error-message">Please enter the valid email address</p>}
        <button>Submit</button><br/>
        <div>

        </div>
    </form>
  )
}
