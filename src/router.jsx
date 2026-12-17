import { createBrowserRouter } from "react-router";
import Layout from "./components/Layout";
import ErrorPage from "./pages/ErrorPage";
import HomePage from "./pages/HomePage";
import LaunchPage from "./pages/LaunchPage";
import NotFoundPage from "./pages/NotFoundPage";

export const router = createBrowserRouter([
    {
        element: <Layout />,
        children: [
            {
                errorElement: <ErrorPage />,
                children: [
                    { index: true, element: <HomePage /> },
                    { path: "launch/:id", element: <LaunchPage /> },
                    { path: "*", element: <NotFoundPage /> },
                ],
            },
        ],
    },
]);
