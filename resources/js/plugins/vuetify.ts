import "@mdi/font/css/materialdesignicons.css";
import { createVuetify } from "vuetify";
import { aliases, mdi } from "vuetify/iconsets/mdi";
import "vuetify/styles";

const formFieldDefaults = {
    variant: "outlined",
};

export default createVuetify({
    icons: {
        defaultSet: "mdi",
        aliases,
        sets: { mdi },
    },
    theme: {
        defaultTheme: localStorage.getItem("appearance") ?? "system",
        themes: {
            light: {
                colors: {
                    background: "#f5f5f5",
                },
            },
        },
    },
    defaults: {
        // form fields
        VTextField: {
            ...formFieldDefaults,
        },
        VSelect: {
            ...formFieldDefaults,
        },
        VCombobox: {
            ...formFieldDefaults,
        },
        VTextarea: {
            ...formFieldDefaults,
        },
    },
});
