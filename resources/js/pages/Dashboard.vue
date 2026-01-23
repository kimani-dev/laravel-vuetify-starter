<script setup lang="ts">
import AppLayout from "@/layouts/AppLayout.vue";
import { dashboard } from "@/routes";
import { type BreadcrumbItem } from "@/types";
import { Head } from "@inertiajs/vue3";
import PlaceholderPattern from "../components/PlaceholderPattern.vue";

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: "Dashboard",
        href: dashboard().url,
    },
];
</script>

<template>
    <Head title="Dashboard" />

    <AppLayout :breadcrumbs="breadcrumbs">
        <div class="h-100 w-100 pa-2 d-flex flex-column ga-3">
            <div class="d-flex flex-column flex-md-row ga-2 h-25">
                <div
                    v-for="n in 3"
                    :key="n"
                    class="rounded-lg border-sm w-100 h-100 h-md-auto"
                >
                    <PlaceholderPattern />
                </div>
            </div>

            <div class="h-75 border-sm rounded-lg">
                <PlaceholderPattern />
            </div>
        </div>
    </AppLayout>
</template>
