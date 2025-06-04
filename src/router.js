// src/router.js

import React from "react";
import { createBrowserRouter } from "react-router-dom";


import Login from "./Login"; 
import Retrieve from "./Retrieve"; 
import InsertdataPage from "./insertdata";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Login />,
  },
  {
    path: "/retrieve",
    element: <Retrieve />,
  },
  {
    path:"/insertdata/:id",
    element: <InsertdataPage />
  },
]);

export default router;
