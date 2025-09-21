import { useTheme } from "../contexts/ThemeContext";

export const Header = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="flex justify-between items-center p-4 bg-[var(--color-bg)] text-[var(--color-text)] shadow">
      <h1 className="text-xl font-bold">Minhas Candidaturas</h1>
      <button
        onClick={toggleTheme}
        className="px-3 py-2 rounded bg-[var(--color-primary)] text-white"
      >
        {theme === "light" ? "🌙 Escuro" : "☀️ Claro"}
      </button>
    </header>
  );
};
