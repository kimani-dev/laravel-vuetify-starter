import { onMounted, ref } from "vue";
import { useTheme } from "vuetify";

type Appearance = "light" | "dark" | "system";

const appearance = ref<Appearance>("system");

const setCookie = (name: string, value: string, days = 365) => {
    const maxAge = days * 24 * 60 * 60;
    document.cookie = `${name}=${value};path=/;max-age=${maxAge};SameSite=Lax`;
};

const getStoredAppearance = () =>
    (localStorage.getItem("appearance") as Appearance | null) ?? "system";

const systemPrefersDark = () =>
    window.matchMedia("(prefers-color-scheme: dark)").matches;

function applyTheme(theme: ReturnType<typeof useTheme>, value: Appearance) {
    if (value === "system") {
        if (systemPrefersDark()) theme.change("dark");
        else theme.change("light");
    } else {
        theme.change(value);
    }
}

// Listen to system theme changes (only when using `system`)
function registerSystemThemeListener(theme: ReturnType<typeof useTheme>) {
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    mq.addEventListener("change", () => {
        if (appearance.value === "system") {
            applyTheme(theme, "system");
        }
    });
}

export function useAppearance() {
    const theme = useTheme();

    onMounted(() => {
        // Load stored preference
        appearance.value = getStoredAppearance();

        // Apply theme on startup
        applyTheme(theme, appearance.value);

        // Watch for system theme changes
        registerSystemThemeListener(theme);
    });

    function updateAppearance(value: Appearance) {
        appearance.value = value;

        localStorage.setItem("appearance", value);
        setCookie("appearance", value);

        applyTheme(theme, value);
    }

    return {
        appearance,
        updateAppearance,
    };
}
