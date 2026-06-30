import { createContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import useLocalStorage from "../hooks/useLocalStorage";

export const AuthContext = createContext()


const AuthProvider = ({children}) =>{

    const [users,setUsers] = useLocalStorage("users",[]);
    const [confirmPass,setConfirmPass] = useState("")

    const [currUser,setCurrUser] = useLocalStorage("currUser" , null)
    


    const navigate = useNavigate()


    const handleRegister = (e) =>{
        e.preventDefault()
        const formData = new FormData(e.target);
        let newObj = {}

    
         
        for(let [key,value] of formData.entries()){
            newObj[key] = value
        } 
        

        if(newObj.password !== confirmPass){
            console.error("Password not match!")
            return;
        }

        setUsers(prev => [...prev,newObj])
        // setValue(users)
        alert("Registered succesfully")
      
        navigate("/signin")
    }
    

    const handleLogin = (e) =>{
        e.preventDefault()

        const formData = new FormData(e.target)

        let newObj = {}

        for(let [key,value] of formData.entries()){
            newObj[key] = value
        }

        const found = users.find(user => user.email === newObj.email && user.password === newObj.password)

        if(!found){
            alert("User not found")
            return;
        }
        navigate("/")
        setCurrUser(found)


    }
console.log(currUser)

    return(
        <AuthContext.Provider value={{handleRegister,setConfirmPass,handleLogin,currUser}}>
            {children}
        </AuthContext.Provider>
    )

}

export default AuthProvider