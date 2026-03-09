import React, { createContext, useState } from 'react'

export const NavbarActiveItemContext = createContext();

export default function NavbarActiveItemContextProvider({children}) {
    const [itemPath, setItemPath] = useState("/home");
    
  return (
    <NavbarActiveItemContext.Provider value={{itemPath, setItemPath}}>
      {children}
    </NavbarActiveItemContext.Provider>
  )
}
