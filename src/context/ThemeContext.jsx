import { createContext, useState } from "react";
import "./App.css";
import { themeContext } from "../App";
export const ThemeContext=createContext();

export const ThemeProvider=({children} )=>{
 const [theme,setTheme]=useState("light");

 return(
   <ThemeContext.ThemeProvider value={{theme,setTheme}}>
    {children}
   </ThemeContext.ThemeProvider>
 )
    
}
