import Header from "./Header";
import Footer from "./Footer";
import { Outlet } from "react-router";

function MasterLayout({ loggedInUser }) {
    return (
        <>
            <Header loggedInUser={loggedInUser}/>
            <main>
                <Outlet/>
            </main>
            <Footer/>
        </>
    )
}

export default MasterLayout;