import Navbar from "./Navbar";
import './header.css'

function Header() {
    return (
        <header className="site-header">
            <div>
                <a className="site-logo" href="/">Logo</a>
            </div>
            <Navbar/>
        </header>
    )
}

export default Header;