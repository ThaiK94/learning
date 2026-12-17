import { Routes, Route } from "react-router-dom";
import { MainLayout } from "../layouts/MainLayout";
import { HomePage } from "../pages/homepage/HomePage";

export function AppROutes(){
    return (
        <Routes>
            <Route element={<MainLayout />}>
                <Route index element={<HomePage />}></Route>
            </Route>
        </Routes>
    );
}