<script setup lang="ts">
import ServerTable from "@/components/ServerTable.vue";
import AppLayout from "@/layouts/AppLayout.vue";
import { index } from "@/routes/roles";
import { BreadcrumbItem, PaginatedResponse, TableHeader } from "@/types";
import { UserPermission, UserRole } from "@/types/authorization";
import moment from "moment";
import { ref } from "vue";
import ManagePermissionsDialog from "./components/ManagePermissionsDialog.vue";

defineProps<{
    roles: PaginatedResponse<UserRole[]>;
    allPermissions: PaginatedResponse<UserPermission[]>;
}>();

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: "Roles",
        href: index().url,
    },
];

const headers: TableHeader[] = [
    { title: "Name", value: "name", cellClassName: "text-capitalize" },
    { title: "Description", value: "description" },
    { title: "Created At", value: "created_at" },
    { title: "Actions", value: "actions" },
];

const managePermissionsDialog = ref(false);
</script>

<template>
    <AppLayout :breadcrumbs>
        <ServerTable :headers :data="roles">
            <template #[`item.created_at`]="{ value }">
                {{ moment(value).format("Do MMMM YYYY") }}
            </template>

            <!-- actions -->
            <template #[`item.actions`]="{ item: role }">
                <div class="d-flex align-center ga-2">
                    <v-menu>
                        <template #activator="{ props }">
                            <v-icon v-bind="props" icon="mdi-dots-horizontal" />
                        </template>

                        <v-card min-width="200">
                            <v-list>
                                <ManagePermissionsDialog
                                    v-model="managePermissionsDialog"
                                    :role
                                    :all-permissions="allPermissions.data"
                                >
                                    <template
                                        #activator="{ props: dialogProps }"
                                    >
                                        <v-list-item
                                            v-bind="dialogProps"
                                            title="Manage Permissions"
                                            prepend-icon="mdi-shield-account-outline"
                                        />
                                    </template>
                                </ManagePermissionsDialog>
                            </v-list>
                        </v-card>
                    </v-menu>
                </div>
            </template>
        </ServerTable>
    </AppLayout>
</template>
