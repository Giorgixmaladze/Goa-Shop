import { useContext } from "react"
import { AuthContext } from "../context/AuthContext"
import { Navigate, Outlet } from "react-router-dom"
import Profile from "../pages/Profile"

const ProtectedRoute = () =>{

    const {currUser} = useContext(AuthContext)


    if(!currUser){
        return <Navigate to="/signin"/>
    }


    return <Profile />
    
}

export default ProtectedRoute