<script setup lang="ts">
import NavUser from "@/components/NavUser.vue";
import { dashboard } from "@/routes";
import { index as rolesIndex } from "@/routes/roles";
import { index as usersIndex } from "@/routes/users";
import { type NavItem } from "@/types";
import AppLogo from "./AppLogo.vue";
import Sidebar from "./Sidebar.vue";

const mainNavItems: NavItem[] = [
    {
        title: "Dashboard",
        href: dashboard(),
        icon: "mdi-view-dashboard-outline",
    },
    {
        title: "Users",
        href: usersIndex(),
        icon: "mdi-account-group-outline",
    },
    {
        title: "Roles",
        href: rolesIndex(),
        icon: "mdi-shield-account-outline",
    },
];

const footerNavItems: NavItem[] = [
    {
        title: "Github Repo",
        href: "https://github.com/kimani-dev/laravel-vuetify-starter.git",
        icon: "mdi-folder-outline",
    },
    {
        title: "Documentation",
        href: "https://laravel.com/docs/starter-kits#vue",
        icon: "mdi-book-open-variant-outline",
    },
];
</script>

<template>
    <Sidebar collapsible="icon" variant="sidebar">
        <template #prepend>
            <v-list>
                <base-link :href="dashboard()">
                    <AppLogo />
                </base-link>
            </v-list>
        </template>

        <v-list nav>
            <v-list-subheader>Platform</v-list-subheader>
            <base-link
                v-for="{ title, icon, href } in mainNavItems"
                :key="title"
                :href
            >
                <v-list-item
                    :title
                    :prepend-icon="icon"
                    link
                    density="compact"
                />
            </base-link>
        </v-list>

        <template #append>
            <v-list nav class="pb-4">
                <v-list-item
                    v-for="{ title, icon, href } in footerNavItems"
                    :key="title"
                    :href="href as string"
                    target="_blank"
                    :title
                    :prepend-icon="icon"
                    density="compact"
                />
                <NavUser />
            </v-list>
        </template>
    </Sidebar>
</template>
