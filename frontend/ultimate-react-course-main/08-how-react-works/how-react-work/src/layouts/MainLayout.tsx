import { Outlet } from "react-router-dom";
import { Nav } from "../components/Nav";

export function MainLayout(){
    return(
        <>
            <Nav></Nav>
            <Outlet></Outlet>
        </>
    )
}