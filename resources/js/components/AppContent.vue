<script setup lang="ts">
interface Props {
    variant?: "header" | "sidebar";
    class?: string;
}

const props = defineProps<Props>();
</script>

<template>
    <v-main :class="`w-100 bg-surface ${props.class}`">
        <slot />
    </v-main>
</template>
