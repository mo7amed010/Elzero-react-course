import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

function About() {
    const { loggedInUser } = useContext(AuthContext);
    return (
        <h1>this is the About page , Hello {loggedInUser ? loggedInUser.firstName : "Guest"}</h1>
        
    )
}
export default About;