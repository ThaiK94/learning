import { Routes, Route } from "react-router-dom";
import { BasicLayout } from "../layouts/BasicLayout";
import { Homepage } from "../pages/homepage/Homepage";

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<BasicLayout></BasicLayout>}>
        <Route index element={<Homepage />}></Route>
      </Route>
    </Routes>
  );
}
