import Navbar from "./Navbar";
import './header.css'

function Header({ loggedInUser }) {
    return (
        <header className="site-header">
            <div>
                <a className="site-logo" href="/">Logo</a>
            </div>
            <Navbar loggedInUser={loggedInUser}/>
        </header>
    )
}

export default Header;