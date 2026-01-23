<script setup lang="ts">
import AppLayout from "@/layouts/AppLayout.vue";
import { index } from "@/routes/users";
import { BreadcrumbItem, PaginatedResponse, User } from "@/types";
defineProps<{
    users: PaginatedResponse<User[]>;
}>();

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: "Users",
        href: index().url,
    },
];

const headers = [
    { title: "Name", value: "name" },
    { title: "Role", value: "roleName" },
    { title: "Email", value: "email" },
];
</script>

<template>
    <AppLayout :breadcrumbs>
        <v-data-table :headers :items="users.data" class="ma-2 elevation-1">
            <template #item.roleName="{ value: roleName }">
                <v-chip
                    :text="roleName"
                    class="text-capitalize"
                    variant="tonal"
                    rounded="lg"
                />
            </template>
        </v-data-table>
    </AppLayout>
</template>
