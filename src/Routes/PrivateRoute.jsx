import React from 'react';
import useAuth from '../hooks/useAuth';
import { Navigate } from 'react-router';

const PrivateRoute = ({children}) => {
    const {user,loading}=useAuth()
    if(loading) return <span className="loading loading-spinner text-warning"></span>

    // console.log("this is user",user );

    if(!user) {return <Navigate to='/login'></Navigate>}

    return children
};

export default PrivateRoute;