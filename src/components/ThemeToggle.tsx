import React from "react";
import { Sun, Moon, Monitor } from "lucide-react";
import { useTheme } from "../lib/theme";
import { Button } from "./ui/Button";
import { Separator } from "./ui/Separator";

export const ThemeToggle: React.FC = () => {
  const { theme, resolvedTheme, toggleTheme } = useTheme();

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={toggleTheme}
      title="Toggle theme"
      className="h-9 w-9 p-0"
    >
      {theme === "system" ? (
        <>
          {resolvedTheme === "dark" ? (
            <Moon className="w-4 h-4" />
          ) : (
            <Sun className="w-4 h-4" />
          )}
        </>
      ) : (
        theme === "dark" ? (
          <Moon className="w-4 h-4" />
        ) : (
          <Sun className="w-4 h-4" />
        )
      )}
      <span className="sr-only">
        Switch to {resolvedTheme === "dark" ? "light" : "dark"} mode
      </span>
    </Button>
  );
};

export const DevicePreviewToggle: React.FC = () => {
  const { theme, setTheme } = useTheme();

  return (
    <div className="flex items-center gap-1">
      <Separator orientation="vertical" className="h-5" />
      <Button
        variant={theme === "system" ? "primary" : "ghost"}
        size="sm"
        onClick={() => setTheme("system")}
        className="h-8 w-8 p-0"
        title="System theme"
      >
        <Monitor className="w-3.5 h-3.5" />
      </Button>
      <Button
        variant={theme === "light" ? "primary" : "ghost"}
        size="sm"
        onClick={() => setTheme("light")}
        className="h-8 w-8 p-0"
        title="Light mode"
      >
        <Sun className="w-3.5 h-3.5" />
      </Button>
      <Button
        variant={theme === "dark" ? "primary" : "ghost"}
        size="sm"
        onClick={() => setTheme("dark")}
        className="h-8 w-8 p-0"
        title="Dark mode"
      >
        <Moon className="w-3.5 h-3.5" />
      </Button>
    </div>
  );
};
