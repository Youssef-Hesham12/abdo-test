import React, { createContext, useState } from 'react';
import {jwtDecode} from 'jwt-decode'
export const LoginTokenContext = createContext();

export default function LoginTokenContextProvider({children}) {
    
    const [loginToken, SetLoginToken] = useState(() => localStorage.getItem("LoginUserToken"));
    let logedUserId = null;

    
    if(localStorage.getItem("LoginUserToken"));
      logedUserId = jwtDecode(localStorage.getItem("LoginUserToken"));
    
  return (
    <LoginTokenContext.Provider value={{loginToken, SetLoginToken, logedUserId}}>
        {/* app*/}
        {children}
    </LoginTokenContext.Provider>
  )
}
