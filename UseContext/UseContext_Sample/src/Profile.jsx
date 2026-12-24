import { useContext } from "react"
import UserContext from "./UserContext"

function Profile()
{
    const name = useContext(UserContext)
    return (
        <>
       
        <h1>Welcome !! {name}❤︎⁠ </h1>
        </>
    )
}

export default Profile;