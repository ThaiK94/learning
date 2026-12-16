import { Routes, Route } from "react-router-dom";
import { BasicLayout } from "../layouts/BasicLayout";
import { HomePage } from "../pages/homepage/HomePage";

export function AppRoute(){
    return(
        <Routes>
            <Route element = {<BasicLayout />}>
                <Route path="/" element = {<HomePage />} />
            </Route>
        </Routes>
    );
}