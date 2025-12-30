import { useContext } from "react";
import { UserContext } from "./UserContext"

const NavBar = () => {
    const {login} = useContext(UserContext);
    return (
        <div>
            <button onClick={()=>{login('홍길동')}}>홍길동 로그인</button>
            <button onClick={()=>{login('춘향이')}}>춘향이 로그인</button>
        </div>
    )
}

export default NavBar
