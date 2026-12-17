import { useContext } from "react";
import { Link, Outlet } from "react-router";
import { ThemeContext } from "../context/ThemeContext";
import Toggle from "./Toggle";

function Layout() {
    const { isDark, setDark } = useContext(ThemeContext);

    return (
        <div className={isDark ? "app app--dark" : "app"}>
            <div className="container">
                <header className="app-header">
                    <Link to="/" className="app-header__title">
                        Дашборд космічних запусків
                    </Link>
                    <Toggle label="Темна тема" checked={isDark} onChange={setDark} />
                </header>

                <main className="app-main">
                    <Outlet />
                </main>
            </div>
        </div>
    );
}

export default Layout;
