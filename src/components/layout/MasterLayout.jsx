import Header from "./Header";
import Footer from "./Footer";
import { Outlet } from "react-router";

function MasterLayout() {
    return (
        <>
            <Header/>
            <main>
                <Outlet/>
            </main>
            <Footer/>
        </>
    )
}

export default MasterLayout;