<script setup lang="ts">
interface Props {
    title: string;
    description?: string;
}

defineProps<Props>();
</script>

<template>
    <div class="mb-8 space-y-0.5">
        <h2 class="text-h6 font-weight-medium">{{ title }}</h2>
        <p v-if="description" class="text-subtitle-2 text-medium-emphasis">
            {{ description }}
        </p>
    </div>
</template>
