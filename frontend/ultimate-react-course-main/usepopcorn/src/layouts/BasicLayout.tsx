import { Outlet } from "react-router-dom";
import { Header } from "../components/Header";

export function BasicLayout() {
  return (
    <>
      <Header></Header>
      <Outlet></Outlet>
    </>
  );
}
