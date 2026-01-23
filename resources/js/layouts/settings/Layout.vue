<script setup lang="ts">
import Heading from "@/components/Heading.vue";
import { toUrl, urlIsActive } from "@/lib/utils";
import { edit as editAppearance } from "@/routes/appearance";
import { edit as editProfile } from "@/routes/profile";
import { show } from "@/routes/two-factor";
import { edit as editPassword } from "@/routes/user-password";
import { type NavItem } from "@/types";
import { computed } from "vue";

const sidebarNavItems: NavItem[] = [
    {
        title: "Profile",
        href: editProfile(),
    },
    {
        title: "Password",
        href: editPassword(),
    },
    {
        title: "Two-Factor Auth",
        href: show(),
    },
    {
        title: "Appearance",
        href: editAppearance(),
    },
];

const currentPath = typeof window !== undefined ? window.location.pathname : "";
const activeTabTitle = computed(() => {
    const activeTab = sidebarNavItems.find((item) =>
        urlIsActive(item.href, currentPath),
    );
    return activeTab?.title ?? "Profile";
});
</script>

<template>
    <div class="px-4 py-6 w-100 w-md-75 w-xl-50">
        <Heading
            title="Settings"
            description="Manage your profile and account settings"
        />

        <v-row>
            <v-col cols="12" md="4">
                <aside class="w-100">
                    <nav class="d-flex flex-column ga-1">
                        <v-tabs
                            direction="vertical"
                            :model-value="activeTabTitle"
                        >
                            <base-link
                                v-for="item in sidebarNavItems"
                                :key="toUrl(item.href)"
                                :href="item.href"
                            >
                                <v-tab
                                    :text="item.title"
                                    :value="item.title"
                                    class="text-capitalize text-body-2 font-weight-medium w-100"
                                />
                            </base-link>
                        </v-tabs>
                    </nav>
                </aside>
            </v-col>

            <v-col cols="12" md="8">
                <section class="pl-3">
                    <slot />
                </section>
            </v-col>
        </v-row>
    </div>
</template>
