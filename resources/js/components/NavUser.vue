<script setup lang="ts">
import { useInitials } from "@/composables/useInitials";
import { useSidebar } from "@/composables/useSidebar";
import { logout } from "@/routes";
import { edit } from "@/routes/profile";
import { router, usePage } from "@inertiajs/vue3";

const page = usePage();
const user = page.props.auth.user;

const { getInitials } = useInitials();
const { open } = useSidebar();

const handleLogout = () => {
    router.flushAll();
};
</script>

<template>
    <v-menu transition="scale-transition">
        <template #activator="{ props }">
            <slot name="activator" :props="props">
                <v-list-item
                    v-bind="props"
                    :prepend-avatar="
                        user.avatar ??
                        `https://ui-avatars.com/api?name=${getInitials(user.name)}`
                    "
                    :title="user.name"
                    append-icon="mdi-unfold-more-horizontal"
                    :density="open ? 'compact' : 'default'"
                />
            </slot>
        </template>

        <v-card min-width="200" rounded="md">
            <v-list nav>
                <v-list-item
                    :prepend-avatar="
                        user.avatar ??
                        `https://ui-avatars.com/api?name=${getInitials(user.name)}`
                    "
                    :title="user.name"
                    :subtitle="user.email"
                    density="compact"
                />
                <v-divider class="mt-1" />
                <base-link :href="edit()" prefetch>
                    <v-list-item
                        prepend-icon="mdi-cog-outline"
                        title="Settings"
                        density="compact"
                    />
                </base-link>
                <v-divider />
                <base-link
                    :href="logout()"
                    @click="handleLogout"
                    data-test="logout-button"
                >
                    <v-list-item
                        prepend-icon="mdi-logout-variant"
                        title="Logout"
                        density="compact"
                    />
                </base-link>
            </v-list>
        </v-card>
    </v-menu>
</template>
