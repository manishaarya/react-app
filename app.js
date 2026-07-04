import React, {lazy, Suspense} from "react";
import reactDom from "react-dom/client";
import { Heading } from "./components/Heading";
import { Body } from "./components/Body";
import { Footer } from "./components/Footer";
import { createBrowserRouter, RouterProvider, Outlet } from "react-router-dom";
import { About } from "./components/About";
import { Error } from "./components/Error";

const RestaurantMenu = lazy(()=> import("./components/RestaurantMenu"));
const AppLayout = () => {
  return (
    <div className="app">
      <Heading />
      <Outlet></Outlet>
      <Footer />
    </div>
  );
};

const routes = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout/>,
    children: [
      {
        path: "/",
        element: <Body />,
      },
      {
        path: "/about",
        element: <About />,
      },
      {
        path: "/menu/:id",
        element: <Suspense fallback={<h2>Loading...</h2>}><RestaurantMenu/></Suspense>
      }
    ],
    errorElement: <Error />,
  },
]);
const root = reactDom.createRoot(document.getElementById("root"));
root.render(<RouterProvider router={routes}></RouterProvider>);
