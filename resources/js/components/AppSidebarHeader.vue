<script setup lang="ts">
import Breadcrumbs from "@/components/Breadcrumbs.vue";
import { useSidebar } from "@/composables/useSidebar";
import type { BreadcrumbItemType } from "@/types";

withDefaults(
    defineProps<{
        breadcrumbs?: BreadcrumbItemType[];
    }>(),
    {
        breadcrumbs: () => [],
    },
);

const { toggleSidebar, open } = useSidebar();
</script>

<template>
    <v-app-bar flat color="transparent">
        <template #prepend>
            <v-icon
                :icon="
                    open
                        ? 'mdi-chevron-left-box-outline'
                        : 'mdi-chevron-right-box-outline'
                "
                title="Toggle Sidebar"
                size="small"
                class="mx-2"
                @click="toggleSidebar"
            />
        </template>

        <div class="pa-2 d-flex align-center ga-2 w-100">
            <template v-if="breadcrumbs && breadcrumbs.length > 0">
                <Breadcrumbs :breadcrumbs="breadcrumbs" />
            </template>
        </div>
    </v-app-bar>
</template>
