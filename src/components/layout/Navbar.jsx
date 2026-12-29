import { NavLink } from "react-router";
import { AuthContext } from "../../context/AuthContext";
import { useContext } from "react";

function Navbar() {

    const { loggedInUser } = useContext(AuthContext);
    return(
        <nav className="site-nav">
            <NavLink to="/">Home</NavLink>
            <NavLink to="/courses">Courses</NavLink>
            <NavLink to="/about">About</NavLink>
            <NavLink to="/users">Users</NavLink>
            {loggedInUser ? (
                <span>Welcome, {loggedInUser.firstName}! </span>
            ) : (
                <>
                    <NavLink to="/login">Login</NavLink>
                    <NavLink to="/register">Register</NavLink>
                </>
            )}
        </nav>
    )
}

export default Navbar;