import { Route, Routes } from "react-router-dom";
import { MainLayout } from "../layouts/MainLayout";
import { Homepage } from "../pages/homepage/Homepage";

export function AppRoutes(){
    return(
        <Routes>
            <Route element={<MainLayout />}>
                <Route index element = {<Homepage />} />
            </Route>
        </Routes>
    )
}