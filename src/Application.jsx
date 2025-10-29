import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { routesData } from "./Routes";
import Navbar from "./Navbar";
import BasicMenu from "./Navbar";
import Box from "@mui/material/Box";

const router = createBrowserRouter(
  routesData.map((r) => ({
    ...r,
    element: (
      <Box sx={{ textAlign: 'center', width: '100%', paddingTop: '20px' }}>
        <BasicMenu />
        {r.element}
      </Box>
    ),
  }))
);

export default function Application() {
  return <RouterProvider router={router} />;
}
