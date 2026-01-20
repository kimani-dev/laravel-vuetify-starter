<script setup lang="ts">
import { useAppearance } from "@/composables/useAppearance";

const { appearance, updateAppearance } = useAppearance();

const tabs = [
    { value: "light", icon: "mdi-white-balance-sunny", label: "Light" },
    { value: "dark", icon: "mdi-moon-waning-crescent", label: "Dark" },
    { value: "system", icon: "mdi-monitor", label: "System" },
] as const;
</script>

<template>
    <div class="d-flex ga-1 align-center pa-2 bg-background rounded-lg mt-2">
        <v-btn
            v-for="{ value, icon, label } in tabs"
            :key="value"
            :text="label"
            :prepend-icon="icon"
            :variant="appearance === value ? undefined : 'plain'"
            size="small"
            class="text-body-2"
            @click="updateAppearance(value)"
        />
    </div>
</template>
