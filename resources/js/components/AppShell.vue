<script setup lang="ts">
interface Props {
    variant?: "header" | "sidebar";
}

defineProps<Props>();
</script>

<template>
    <v-app class="w-100 h-100">
        <slot />
    </v-app>
</template>
