import { useEffect, useState } from "react";
import {Outlet, Navigate} from "react-router-dom"
const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;

let AuthMiddleware = () => {

    const [authenticated, setauthenticated] = useState(false);

    useEffect(()=>{
        fetch(`${BACKEND_URL}/react/auth`,{
            method:'get',
            credentials : "include"
        })
        .then((res) => res.json())
        .then(data => {
            if(data.success){
                setauthenticated(true);
            }
        })
        .catch((err)=>{
            console.error(err)
        })
    })

    return authenticated ? <Navigate to="/home" replace/> : <Outlet/>;

}

export default AuthMiddleware;