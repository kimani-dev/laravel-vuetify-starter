<script setup lang="ts">
interface BreadcrumbItemType {
    title: string;
    href?: string;
}

defineProps<{
    breadcrumbs: BreadcrumbItemType[];
}>();
</script>

<template>
    <p v-if="breadcrumbs.length == 1" class="text-body-2">
        {{ breadcrumbs[0].title }}
    </p>
    <v-breadcrumbs v-else :items="breadcrumbs">
        <template #title="{ item }">
            <span class="text-body-2">
                {{ item.title }}
            </span>
        </template>
    </v-breadcrumbs>
</template>
