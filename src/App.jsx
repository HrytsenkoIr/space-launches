import { useState } from "react";
import Toggle from "./components/Toggle";
import { FiltersProvider } from "./context/FiltersProvider";
import HomePage from "./pages/HomePage";

function App() {
    const [isDark, setDark] = useState(false);

    return (
        <FiltersProvider>
            <div className={isDark ? "app app--dark" : "app"}>
                <div className="container">
                    <header className="app-header">
                        <h1 className="app-header__title">Дашборд космічних запусків</h1>
                        <Toggle label="Темна тема" checked={isDark} onChange={setDark} />
                    </header>

                    <main className="app-main">
                        <HomePage />
                    </main>
                </div>
            </div>
        </FiltersProvider>
    );
}

export default App;
