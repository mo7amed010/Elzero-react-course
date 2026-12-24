import { NavLink } from "react-router";

function Navbar(){
    return(
        <nav className="site-nav">
            <NavLink to="/">Home</NavLink>
            <NavLink to="/courses">Courses</NavLink>
            <NavLink to="/about">About</NavLink>
            <NavLink to="/register">Register</NavLink>
            <NavLink to="/users">Users</NavLink>
        </nav>
    )
}

export default Navbar;