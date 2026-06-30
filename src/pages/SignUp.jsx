import { useContext } from "react"
import { AuthContext } from "../context/AuthContext"

const SignUp = () =>{
    const {handleRegister,setConfirmPass} = useContext(AuthContext)

    return(
        <div>
            <h1>Register Page</h1>
            <form onSubmit={handleRegister}>
                <label htmlFor="firstname">FirstName:</label>
                <input type="text" id="firstname" name="firstname" placeholder="Enter your Firstname..."/>
                <label htmlFor="lastname">LastName:</label>
                <input type="text" name="lastname" id="lastname" placeholder="Enter your Lastname..." />
                <label htmlFor="phone">Phone num:</label>
                <input type="number" id="number" placeholder="Enter your number..." name="number" />
                <label htmlFor="email">Email:</label>
                <input type="email" id="email" placeholder="Enter your Email..." name="email"/>

                <label htmlFor="password">Password:</label>
                <input type="password" name="password" id="password" placeholder="Enter your password..." />

                <label htmlFor="confirm">Confirm password:</label>
                <input type="password" name="confirm" id="confirm" placeholder="Confirm password..." onChange={(e) => setConfirmPass(e.target.value)} />

                <button>Register</button>
            </form>
        </div>
    )
} 

export default SignUp