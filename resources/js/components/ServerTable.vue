<script setup lang="ts">
import { PaginatedResponse } from "@/types";
import { router } from "@inertiajs/vue3";
import { ref, watch } from "vue";
import ServerTableFilters from "./ServerTableFilters.vue";

interface TableHeader {
    title: string;
    value: string;
    sortable?: boolean;
    width?: string;
}
interface ServerTableProps {
    data: PaginatedResponse<any[]>;
    headers: TableHeader[];
    containerClass?: string;
    tableClass?: string;
}

const props = defineProps<ServerTableProps>();

// fetch data
const isFetchingData = ref(false);
const isInitialRender = ref(true);
function fetchData(opts?: { page: number; itemsPerPage: number }) {
    if (isInitialRender.value) {
        isInitialRender.value = false;
        return;
    }

    router.get(
        props.data.meta.path,
        {
            search: search.value,
            page: opts?.page ?? 1,
            limit: opts?.itemsPerPage ?? 10,
            ...filters.value,
        },
        {
            onStart: () => (isFetchingData.value = true),
            onFinish: () => (isFetchingData.value = false),
            preserveState: true,
        },
    );
}

// search
const search = ref("");
watch(search, () => fetchData());
// filter
const filters = ref<Record<string, string>>({});
watch(filters, () => fetchData(), { deep: true });
</script>

<template>
    <div class="pa-2 pa-md-4" :class="`${containerClass}`">
        <ServerTableFilters v-model:search="search" v-model:filters="filters" />

        <v-data-table-server
            :headers="headers"
            :items="data.data"
            :items-length="data.meta.total"
            :header-props="{
                class: 'text-uppercase font-weight-medium bg-background text-caption',
            }"
            :class="`border-thin rounded-lg mt-5 ${tableClass}`"
            :loading="isFetchingData"
            @update:options="fetchData"
        >
            <template
                v-for="header in headers"
                :key="header.value"
                #[`item.${header.value}`]="{ item, value }"
            >
                <slot
                    :name="`item.${header.value}`"
                    :item="item"
                    :value="value"
                >
                    <!-- default value if item is not used -->
                    {{ item[header.value] }}
                </slot>
            </template>
        </v-data-table-server>
    </div>
</template>
