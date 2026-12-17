import { RouterProvider } from "react-router/dom";
import { FiltersProvider } from "./context/FiltersProvider";
import { ThemeProvider } from "./context/ThemeProvider";
import { router } from "./router";

function App() {
    return (
        <ThemeProvider>
            <FiltersProvider>
                <RouterProvider router={router} />
            </FiltersProvider>
        </ThemeProvider>
    );
}

export default App;
