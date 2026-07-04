import { useContext } from "react"
import { AuthContext } from "../context/AuthContext"

const Profile = () =>{
    const {currUser} = useContext(AuthContext);

    return(
        <div>
            <h2>{currUser.firstname}</h2>
            <p>{currUser.email}</p>
        </div>
    )

}

export default Profile