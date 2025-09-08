import { Outlet } from "react-router-dom";
import Header from "../components/Header/Header";

const Main = () => {
  return (
    <div className="w-full">
      <Header></Header>
      <div className="w-10/12 mx-auto">
        <Outlet></Outlet>
      </div>
    </div>
  );
};

export default Main;
