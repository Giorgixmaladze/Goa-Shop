import { Link } from "react-router-dom"

const Home = () =>{
    return(
        <header>
            <h1>Home Page</h1>
            <nav>
                <Link to="/register">Register</Link>
                <Link to="/signin">Sign in</Link>
                <Link to="/profile">Profile </Link>
            </nav>
        </header>
    )
}
export default Home