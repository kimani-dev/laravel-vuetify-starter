<script setup lang="ts">
import { InertiaLinkProps, Link } from "@inertiajs/vue3";

const props = defineProps<InertiaLinkProps>();
</script>

<template>
    <Link v-bind="props" class="text-decoration-none text-surface-variant">
        <slot />
    </Link>
</template>
