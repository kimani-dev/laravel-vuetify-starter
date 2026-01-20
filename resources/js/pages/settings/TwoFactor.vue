<script setup lang="ts">
import HeadingSmall from "@/components/HeadingSmall.vue";
import TwoFactorRecoveryCodes from "@/components/TwoFactorRecoveryCodes.vue";
import TwoFactorSetupModal from "@/components/TwoFactorSetupModal.vue";
import { useTwoFactorAuth } from "@/composables/useTwoFactorAuth";
import AppLayout from "@/layouts/AppLayout.vue";
import SettingsLayout from "@/layouts/settings/Layout.vue";
import { disable, enable, show } from "@/routes/two-factor";
import { BreadcrumbItem } from "@/types";
import { Form, Head } from "@inertiajs/vue3";
import { onUnmounted, ref } from "vue";

interface Props {
    requiresConfirmation?: boolean;
    twoFactorEnabled?: boolean;
}

withDefaults(defineProps<Props>(), {
    requiresConfirmation: false,
    twoFactorEnabled: false,
});

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: "Two-Factor Authentication",
        href: show.url(),
    },
];

const { hasSetupData, clearTwoFactorAuthData } = useTwoFactorAuth();
const showSetupModal = ref<boolean>(false);

onUnmounted(() => {
    clearTwoFactorAuthData();
});
</script>

<template>
    <AppLayout :breadcrumbs="breadcrumbs">
        <Head title="Two-Factor Authentication" />
        <SettingsLayout>
            <div class="space-y-6">
                <HeadingSmall
                    title="Two-Factor Authentication"
                    description="Manage your two-factor authentication settings"
                />

                <div v-if="!twoFactorEnabled">
                    <v-chip
                        color="error"
                        text="Disabled"
                        size="small"
                        class="mt-2"
                    />

                    <p class="text-medium-emphasis text-body-2 mt-3">
                        When you enable two-factor authentication, you will be
                        prompted for a secure pin during login. This pin can be
                        retrieved from a TOTP-supported application on your
                        phone.
                    </p>

                    <div class="mt-2">
                        <v-btn
                            v-if="hasSetupData"
                            prepend-icon="mdi-shield-check-outline"
                            text="Continue Setup"
                            color="primary"
                            class="text-body-2"
                            @click="showSetupModal = true"
                        />
                        <Form
                            v-else
                            v-bind="enable.form()"
                            @success="showSetupModal = true"
                            #default="{ processing }"
                        >
                            <v-btn
                                type="submit"
                                text="Enable 2FA"
                                prepend-icon="mdi-shield-check-outline"
                                color="primary"
                                class="text-body-2"
                                :loading="processing"
                            />
                        </Form>
                    </div>
                </div>

                <div v-else>
                    <v-chip
                        color="success"
                        text="Enabled"
                        size="small"
                        class="mt-2"
                    />

                    <p class="text-medium-emphasis text-body-2 my-3">
                        With two-factor authentication enabled, you will be
                        prompted for a secure, random pin during login, which
                        you can retrieve from the TOTP-supported application on
                        your phone.
                    </p>

                    <TwoFactorRecoveryCodes />

                    <div class="mt-3">
                        <Form v-bind="disable.form()" #default="{ processing }">
                            <v-btn
                                type="submit"
                                prepend-icon="mdi-shield-off-outline"
                                text="Disable 2FA"
                                color="error"
                                class="text-body-2"
                                rounded="lg"
                                :loading="processing"
                            />
                        </Form>
                    </div>
                </div>

                <TwoFactorSetupModal
                    v-model:isOpen="showSetupModal"
                    :requiresConfirmation="requiresConfirmation"
                    :twoFactorEnabled="twoFactorEnabled"
                />
            </div>
        </SettingsLayout>
    </AppLayout>
</template>
