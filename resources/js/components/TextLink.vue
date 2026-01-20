<script setup lang="ts">
import { LinkComponentBaseProps, Method } from "@inertiajs/core";

interface Props {
    href: LinkComponentBaseProps["href"];
    tabindex?: number;
    method?: Method;
    as?: string;
}

defineProps<Props>();
</script>

<template>
    <base-link
        :href="href"
        :tabindex="tabindex"
        :method="method"
        :as="as"
        class="text-decoration-underline text-medium-emphasis"
    >
        <slot />
    </base-link>
</template>
