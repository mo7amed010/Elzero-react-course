import { Outlet } from "react-router";
import Header from "./Header";

function SimpleLayout({ loggedInUser }) {
    return (
        <>
            <Header loggedInUser={loggedInUser}/>
            <main>
                <Outlet/>
            </main>
        </>
    )
}

export default SimpleLayout;