<script setup lang="ts">
import AppLayout from "@/layouts/AppLayout.vue";
import { index } from "@/routes/users";
import { BreadcrumbItem, User } from "@/types";
defineProps<{
    users: User[];
}>();

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: "Users",
        href: index().url,
    },
];

const headers = [
    { title: "Name", value: "name" },
    { title: "Email", value: "email" },
];
</script>

<template>
    <AppLayout :breadcrumbs>
        <v-data-table
            :headers
            :items="users"
            class="ma-2 elevation-1"
        ></v-data-table>
    </AppLayout>
</template>
