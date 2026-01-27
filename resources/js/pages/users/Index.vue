<script setup lang="ts">
import ServerTable from "@/components/ServerTable.vue";
import AppLayout from "@/layouts/AppLayout.vue";
import { index } from "@/routes/users";
import { BreadcrumbItem, PaginatedResponse, TableHeader, User } from "@/types";
defineProps<{
    users: PaginatedResponse<User[]>;
}>();

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: "Users",
        href: index().url,
    },
];

const headers: TableHeader[] = [
    { title: "Name", value: "name" },
    { title: "Role", value: "roleName" },
    { title: "Email", value: "email" },
];
</script>

<template>
    <AppLayout :breadcrumbs>
        <ServerTable :headers :data="users">
            <template #[`item.roleName`]="{ value: roleName }">
                <v-chip
                    :text="roleName"
                    class="text-capitalize"
                    variant="tonal"
                    rounded="lg"
                />
            </template>
        </ServerTable>
    </AppLayout>
</template>
