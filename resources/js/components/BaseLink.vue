<script setup lang="ts">
import { Link } from "@inertiajs/vue3";

defineProps<{
    href?: string;
    prefetch?: boolean;
}>();
</script>

<template>
    <Link :href class="text-decoration-none text-surface-variant" :prefetch>
        <slot />
    </Link>
</template>
