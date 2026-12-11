import { HomePage } from "../pages/public/HomePage";
import { MainLayout } from "../layouts/MainLayout";
import { Routes, Route } from 'react-router-dom'

export function AppRoutes() {
  return (
    <>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<HomePage />}></Route>
        </Route>
      </Routes>
    </>
  );
}
