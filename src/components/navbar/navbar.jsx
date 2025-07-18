import StyleNav from './navbar.module.css'
import imgLogo from "../home/images/logo.png"
import { NavLink, useNavigate } from "react-router-dom";



function NavBar (){
    const navigate = useNavigate()
    const logout = () =>{
        navigate("/login")
        localStorage.setItem("isLoggedIn", "false")
    }
    return(
        <>
            <nav className={StyleNav.nav}>
                <div className={StyleNav.logo}>
                    <img src={imgLogo} alt="logo image" />
                </div>
                <ul className={StyleNav.list}>
                  
                        <li className={StyleNav.link_list}>
                        <NavLink to="/home" className={({ isActive }) =>
                            isActive ? `${StyleNav.link} ${StyleNav.active}` : StyleNav.link}>home</NavLink>
                        </li>
                    <li className={StyleNav.link_list}>
                        <NavLink to="/about" className={({ isActive }) =>
                            isActive ? `${StyleNav.link} ${StyleNav.active}` : StyleNav.link}>About</NavLink>
                        </li>
                    <li className={StyleNav.link_list}>
                        <NavLink to="/contact" className={({ isActive }) =>
                            isActive ? `${StyleNav.link} ${StyleNav.active}` : StyleNav.link}>Contact</NavLink>
                        </li>
                    <li className={StyleNav.link_list}>
                        <NavLink to="/product" className={({ isActive }) =>
                            isActive ? `${StyleNav.link} ${StyleNav.active}` : StyleNav.link}>products</NavLink>
                    </li>
                    <li className={StyleNav.link_list}>
                        <button onClick={logout}>
                            Log Out
                        </button>
                        
                    </li>
                </ul>
            </nav>
        </>
    )
}
export default NavBar;