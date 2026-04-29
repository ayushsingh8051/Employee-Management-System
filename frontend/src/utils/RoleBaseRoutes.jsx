import react from "react"
import { useAuth } from "../context/authContext"

const RoleBaseRoutes = ({ children, requiredRoles }) => {
    const {user, loading} = useAuth()

    if(loading){
        return <div>Loading...</div>
    }
    
    if(!requiredRoles.includes(user.role)){
        <Navigate to="/unauthorized" />
    }

    return user ? children : <Navigate to="/login" />
}

export default RoleBaseRoutes;