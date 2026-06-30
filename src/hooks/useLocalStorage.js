import { useEffect, useState } from "react"

const useLocalStorage = (key,initialValue) =>{
    const [value,setvalue] = useState(JSON.parse(localStorage.getItem(key)) || initialValue)


    useEffect(() =>{
        localStorage.setItem(key,JSON.stringify(value))
    },[key,value])

    return [value,setvalue]
}

export default useLocalStorage