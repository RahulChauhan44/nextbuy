import { useContext } from "react";
import {ThemeContext} from "../context/ThemeContext"

const ThemeToggle=()=>{
    const { theme, setTheme } = useContext(ThemeContext);
    const toggleTheme=()=>{
        // setTheme(theme=="light" ? "dark" : "light")
        setTheme(prev => (prev == "light" ? "dark" : "light"));
    };
    return (
        <>
    <button className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-700" 
        onClick={toggleTheme}>
        {theme=="light"?"Switch to Dark":"Switch to Light"}
    </button>
        </>
    )
}

export default ThemeToggle