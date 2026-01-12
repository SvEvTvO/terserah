import { Navigate } from "react-router-dom"


function ProtectedRouteBeforeLogin({ children }) {
    const token = localStorage.getItem('token')
    if (!token) {
        return <Navigate to='/' replace />
    }
    return children
}

export default ProtectedRouteBeforeLogin