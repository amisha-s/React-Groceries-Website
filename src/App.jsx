import React from "react";
import Home from "./components/Home";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import FruitsVeggies from "./components/FruitsVeggies";
import DairyEggs from "./components/DairyEggs";
import SeaFood from "./components/SeaFood";
import AllProducts from "./components/AllProducts";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

const router = createBrowserRouter([
  { path: "/", element: <Home /> },
  { path: "/fruitsVeggies", element: <div><Navbar/><FruitsVeggies/><Footer/></div>},
  { path: "/dairyEggs", element: <div><Navbar/><DairyEggs/><Footer/></div> },
  { path: "/seaFood", element: <div><Navbar/><SeaFood/><Footer/></div> },
  { path: "/allProducts", element: <div><Navbar/><AllProducts/><Footer/></div> },

  {},
]);

const App = () => {
  return <RouterProvider router={router} />;
};

export default App;
