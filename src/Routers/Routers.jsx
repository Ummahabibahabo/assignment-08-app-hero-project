import { createBrowserRouter } from "react-router";
import MainLayout from "../Components/MainLayout";
import Home from "../pages/Home";
import Apps from "../pages/Apps";
import Installation from "../pages/Installation";
import Banner from "../Components/Banner";
import ErrorPage from "../pages/ErrorPage";
import AppDetails from "../Components/AppDetails";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: MainLayout,
    errorElement: <ErrorPage></ErrorPage>,
    children: [
      {
        index: true,
        Component: Home,
        loader: () => fetch("../Hero.json"),
      },
      {
        path: "/apps",
        Component: Apps,
      },
      {
        path: "/installation",
        Component: Installation,
      },
      {
        path: "/appDetails",
        Component: AppDetails,
      },
    ],
  },
]);
