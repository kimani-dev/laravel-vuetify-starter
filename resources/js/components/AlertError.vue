<script setup lang="ts">
import { computed } from "vue";

interface Props {
    errors: string[];
    title?: string;
}

const props = withDefaults(defineProps<Props>(), {
    title: "Something went wrong.",
});

const uniqueErrors = computed(() => Array.from(new Set(props.errors)));
</script>

<template>
    <div class="pa-4 border-sm w-100 rounded-lg">
        <div class="d-flex align-center ga-2">
            <v-icon icon="mdi-alert-circle-outline" color="error" size="18" />
            <p class="text-body-2 text-error">{{ title }}</p>
        </div>
        <ul
            class="text-body-2 text-error mt-2 pl-10"
            style="list-style-type: disc"
        >
            <li v-for="(error, index) in uniqueErrors" :key="index">
                {{ error }}
            </li>
        </ul>
    </div>
</template>
