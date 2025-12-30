import { useContext } from "react"
import { ThemeContext } from "./ThemeContext"

const Header = () => {
  //데이터를 잡기! App.js에서 value에 넣었던 주파수에 들어가있는(채널)
  const {isDark,setIsDark} = useContext(ThemeContext);
  const handleClick = ()=>{
    setIsDark(!isDark);
  }
  return (
    <div className="header">
        <button onClick={handleClick}>모드변경</button>
      </div>
  )
}

export default Header