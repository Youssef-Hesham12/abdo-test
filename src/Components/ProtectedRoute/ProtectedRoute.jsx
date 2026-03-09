import React from 'react'
import { Navigate } from 'react-router-dom'

export default function ProtectedRoute({requireToken = true, children}) {

    const storedToken = localStorage.getItem("LoginUserToken");
    
    if(requireToken === (!!storedToken)){
        return <> {children} </>
    }
    else{
        if(storedToken){
            return <Navigate to='/home'/>
        }
        else{
            return <Navigate to='/login'/>
        }
    }
}
