import { useContext } from "react"
import { AuthContext } from "../context/AuthContext"
import { Link } from "react-router-dom"

const SignIn = () => {
    const {handleLogin} = useContext(AuthContext)
    return (
        <div>
            <h1>Login Page</h1>

            <form onSubmit={handleLogin} >
                
                <label htmlFor="email">Email:</label>
                <input type="email" id="email" placeholder="Enter your Email..." name="email" />

                <label htmlFor="password">Password:</label>
                <input type="password" name="password" id="password" placeholder="Enter your password..." />

                <Link to="/register">Go to register page</Link>
                <button>Register</button>
            </form>
        </div>
    )
}

export default SignIn