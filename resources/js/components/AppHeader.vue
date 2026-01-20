<script setup lang="ts">
import AppLogo from "@/components/AppLogo.vue";
import Breadcrumbs from "@/components/Breadcrumbs.vue";
import { getInitials } from "@/composables/useInitials";
import { urlIsActive } from "@/lib/utils";
import { dashboard } from "@/routes";
import type { BreadcrumbItem, NavItem } from "@/types";
import { InertiaLinkProps, usePage } from "@inertiajs/vue3";
import { computed } from "vue";
import NavUser from "./NavUser.vue";

interface Props {
    breadcrumbs?: BreadcrumbItem[];
}

withDefaults(defineProps<Props>(), {
    breadcrumbs: () => [],
});

const page = usePage();
const auth = computed(() => page.props.auth);

const isCurrentRoute = computed(
    () => (url: NonNullable<InertiaLinkProps["href"]>) =>
        urlIsActive(url, page.url),
);

const mainNavItems: NavItem[] = [
    {
        title: "Dashboard",
        href: dashboard(),
        icon: "mdi-view-dashboard-outline",
    },
];

const rightNavItems: NavItem[] = [
    {
        title: "Repository",
        href: "https://github.com/laravel/vue-starter-kit",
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
    <v-app-bar flat :extended="breadcrumbs.length > 1" color="transparent">
        <template #prepend>
            <v-icon icon="mdi-menu" class="d-md-none" />
        </template>

        <responsive>
            <div class="d-flex pa-2 align-center justify-space-between w-100">
                <div class="d-flex ga-2 align-center">
                    <base-link :href="dashboard()">
                        <AppLogo />
                    </base-link>

                    <!-- links -->
                    <div class="d-flex align-center ga-2 ml-4">
                        <base-link
                            v-for="(item, index) in mainNavItems"
                            :key="index"
                            :href="dashboard()"
                        >
                            <v-btn
                                :text="item.title"
                                class="text-capitalize"
                                :prepend-icon="item.icon"
                                :active="isCurrentRoute(item.href)"
                            />
                        </base-link>
                    </div>
                </div>

                <!-- menu items -->
                <div class="d-flex align-center">
                    <v-btn icon="mdi-magnify" />
                    <base-link
                        v-for="item in rightNavItems"
                        :key="item.title"
                        :href="item.href"
                    >
                        <v-btn
                            v-tooltip:bottom="item.title"
                            :icon="item.icon"
                            variant="text"
                        />
                    </base-link>
                    <NavUser>
                        <template #activator="{ props }">
                            <v-avatar
                                v-bind="props"
                                :image="
                                    auth.user.avatar ??
                                    `https://ui-avatars.com/api?name=${getInitials(auth.user.name)}`
                                "
                            />
                        </template>
                    </NavUser>
                </div>
            </div>
        </responsive>

        <template #extension>
            <responsive v-if="breadcrumbs.length > 1">
                <div class="d-flex w-100">
                    <Breadcrumbs :breadcrumbs="breadcrumbs" />
                </div>
            </responsive>
        </template>
    </v-app-bar>
</template>
