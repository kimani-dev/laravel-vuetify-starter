<script setup lang="ts">
import PasswordController from "@/actions/App/Http/Controllers/Settings/PasswordController";
import AppLayout from "@/layouts/AppLayout.vue";
import SettingsLayout from "@/layouts/settings/Layout.vue";
import { edit } from "@/routes/user-password";
import { Form, Head } from "@inertiajs/vue3";

import HeadingSmall from "@/components/HeadingSmall.vue";
import PasswordInput from "@/components/PasswordInput.vue";
import { type BreadcrumbItem } from "@/types";

const breadcrumbItems: BreadcrumbItem[] = [
    {
        title: "Password settings",
        href: edit().url,
    },
];
</script>

<template>
    <AppLayout :breadcrumbs="breadcrumbItems">
        <Head title="Password settings" />

        <SettingsLayout>
            <div>
                <HeadingSmall
                    title="Update password"
                    description="Ensure your account is using a long, random password to stay secure"
                />

                <Form
                    v-bind="PasswordController.update.form()"
                    :options="{
                        preserveScroll: true,
                    }"
                    reset-on-success
                    :reset-on-error="[
                        'password',
                        'password_confirmation',
                        'current_password',
                    ]"
                    class="mt-5"
                    v-slot="{ errors, processing, recentlySuccessful }"
                >
                    <PasswordInput
                        id="current_password"
                        name="current_password"
                        label="Current password"
                        density="compact"
                        placeholder="Current password"
                        required
                        :error-messages="errors.current_password"
                        persistent-placeholder
                    />
                    <PasswordInput
                        id="password"
                        name="password"
                        label="Password"
                        density="compact"
                        placeholder="Password"
                        required
                        :error-messages="errors.password"
                        persistent-placeholder
                    />
                    <PasswordInput
                        id="password_confirmation"
                        name="password_confirmation"
                        label="Password confirmation"
                        density="compact"
                        placeholder="Password confirmation"
                        required
                        :error-messages="errors.password_confirmation"
                        persistent-placeholder
                    />

                    <div class="d-flex align-center ga-2">
                        <v-btn
                            type="submit"
                            text="Save password"
                            class="text-body-2"
                            color="primary"
                            data-test="update-password-button"
                            :loading="processing"
                        />

                        <Transition name="slide-x-transition">
                            <p
                                v-show="recentlySuccessful"
                                class="text-body-2 text-success"
                            >
                                Saved.
                            </p>
                        </Transition>
                    </div>
                </Form>
            </div>
        </SettingsLayout>
    </AppLayout>
</template>
