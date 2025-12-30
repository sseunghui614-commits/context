//채널 가져오기
import { useState } from "react"
import { ThemeContext } from "./components/ThemeContext"
import Page from "./components/Page";
const App = () => {
  //false: 라이트모드 , true : 다크모드 // 전송시켜줌
  const [isDark,setIsDark] = useState(false);
  const style = {
    backgroundColor : isDark ? "#333" : "#EEE",
    color : isDark ? "#fff" : "#222",
    height: '30vh'
  }
  return (
    //주파수 역할
    <ThemeContext.Provider value={{isDark,setIsDark}}>
      <div className="app" style={style}>
        <h1>Context 활용</h1>
        <Page />
      </div>
    </ThemeContext.Provider>
  )
}

export default App