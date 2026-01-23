<script setup lang="ts">
import { useSidebar } from "@/composables/useSidebar";
import { computed, type HTMLAttributes } from "vue";
import { useDisplay } from "vuetify";
interface SidebarProps {
    side?: "left" | "right";
    variant?: "sidebar" | "floating" | "inset";
    collapsible?: "offcanvas" | "icon" | "none";
    class?: HTMLAttributes["class"];
}

const props = withDefaults(defineProps<SidebarProps>(), {
    side: "left",
    variant: "sidebar",
    collapsible: "offcanvas",
});

const { open } = useSidebar();
const { mobile } = useDisplay();

const drawerValue = computed({
    get() {
        // when mobile return plain open
        if (mobile.value) return open.value;

        // when rail return true always
        if (props.collapsible === "icon") return true;
        return open.value;
    },
    set(newValue) {
        open.value = newValue;
    },
});
</script>

<template>
    <v-navigation-drawer
        v-model="drawerValue"
        color="background"
        :rail="collapsible === 'icon' && !open && !mobile"
        :location="side"
        :floating="variant === 'floating'"
    >
        <template #prepend>
            <slot name="prepend" />
        </template>

        <slot />

        <template #append>
            <slot name="append" />
        </template>
    </v-navigation-drawer>
</template>
