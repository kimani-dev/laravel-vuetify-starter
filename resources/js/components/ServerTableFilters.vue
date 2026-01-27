<script setup lang="ts">
import { usePage } from "@inertiajs/vue3";
import { watchDebounced } from "@vueuse/core";
import { computed, ref, watch } from "vue";

defineProps<{
    search: string;
    filters?: Record<string, string>;
}>();
const emit = defineEmits<{
    "update:search": [value: string];
    "update:filters": [value: Record<string, string>];
}>();

// initial params from URL
const page = usePage();
const url = page.url;
const queryString = url.split("?")?.[1];
const params = Object.fromEntries(new URLSearchParams(queryString));

// search
const searchValue = ref(params?.search ?? "");
// filters
const filterOptions = page.props.filterOptions;
const filterValues = ref<Record<string, string>>(initialFilterValues());
const activeFilterKeys = computed(() =>
    Object.keys(filterValues.value).filter(
        (filterKey) => !!filterValues.value[filterKey],
    ),
);
//watch for search/filter changes and emit
watchDebounced(
    searchValue,
    (newSearchValue) => emit("update:search", newSearchValue),
    { debounce: 500, maxWait: 1000 },
);
watch(
    filterValues,
    (newFilterValues) => emit("update:filters", newFilterValues),
    { deep: true },
);

// HELPERS
function initialFilterValues() {
    if (filterOptions)
        return Object.keys(filterOptions).reduce<Record<string, string>>(
            (acc, curr) => {
                acc[curr] = params?.[curr] ?? "";
                return acc;
            },
            {},
        );
    else return {};
}

function resetAllFilters() {
    if (!activeFilterKeys.value.length) return;

    activeFilterKeys.value.forEach(
        (activeFilterKey) => (filterValues.value[activeFilterKey] = ""),
    );
}
</script>

<template>
    <div class="d-flex align-center">
        <v-text-field
            v-model="searchValue"
            label="Search"
            density="compact"
            prepend-inner-icon="mdi-magnify"
            rounded="lg"
            hide-details="auto"
            clearable
            persistent-clear
        />

        <v-spacer />

        <div class="d-flex align-center ga-3">
            <v-menu v-if="Object.keys(filterValues).length">
                <template #activator="{ props }">
                    <v-badge
                        :model-value="activeFilterKeys.length > 0"
                        dot
                        offset-x="-4"
                        offset-y="-3"
                    >
                        <v-btn
                            v-bind="props"
                            theme="dark"
                            text="Filters"
                            class="text-body-2"
                            append-icon="mdi-filter-variant"
                            variant="outlined"
                        />
                    </v-badge>
                </template>

                <v-card min-width="400">
                    <v-card-title>
                        <p class="text-subtitle-2 text-uppercase">Filters</p>
                    </v-card-title>
                    <v-card-text>
                        <div
                            v-for="(options, filterKey) in filterOptions"
                            :key="filterKey"
                            class="mt-2"
                        >
                            <p class="text-caption text-capitalize">
                                {{ filterKey }}
                            </p>
                            <v-chip-group v-model="filterValues[filterKey]">
                                <v-chip
                                    v-for="{ text, value } in options"
                                    :key="value"
                                    :text
                                    :value
                                    filter
                                />
                            </v-chip-group>
                        </div>
                    </v-card-text>

                    <v-card-actions class="justify-end">
                        <v-btn
                            text="Reset All"
                            size="small"
                            variant="outlined"
                            class="text-body-2"
                            prepend-icon="mdi-close"
                            @click="resetAllFilters"
                        />
                    </v-card-actions>
                </v-card>
            </v-menu>
        </div>
    </div>
</template>
