import { useMemo, useState } from "react";
import { ThemeContext } from "./ThemeContext";

export function ThemeProvider({ children }) {
    const [isDark, setDark] = useState(false);

    const value = useMemo(() => ({ isDark, setDark }), [isDark]);

    return <ThemeContext value={value}>{children}</ThemeContext>;
}
