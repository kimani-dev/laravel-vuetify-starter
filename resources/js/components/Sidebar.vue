<script setup lang="ts">
import { useSidebar } from "@/composables/useSidebar";
import { computed, type HTMLAttributes } from "vue";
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
const drawerValue = computed(() => {
    // when rail return true always
    if (props.collapsible === "icon") return true;
    return open.value;
});
</script>

<template>
    <v-navigation-drawer
        :model-value="drawerValue"
        color="background"
        :rail="collapsible === 'icon' && !open"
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
