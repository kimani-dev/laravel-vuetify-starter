<script setup lang="ts">
import ProfileController from "@/actions/App/Http/Controllers/Settings/ProfileController";
import { edit } from "@/routes/profile";
import { send } from "@/routes/verification";
import { Form, Head, usePage } from "@inertiajs/vue3";

import DeleteUser from "@/components/DeleteUser.vue";
import HeadingSmall from "@/components/HeadingSmall.vue";
import AppLayout from "@/layouts/AppLayout.vue";
import SettingsLayout from "@/layouts/settings/Layout.vue";
import { type BreadcrumbItem } from "@/types";

interface Props {
    mustVerifyEmail: boolean;
    status?: string;
}

defineProps<Props>();

const breadcrumbItems: BreadcrumbItem[] = [
    {
        title: "Profile settings",
        href: edit().url,
    },
];

const page = usePage();
const user = page.props.auth.user;
</script>

<template>
    <AppLayout :breadcrumbs="breadcrumbItems">
        <Head title="Profile settings" />

        <SettingsLayout>
            <div class="d-flex flex-column ga-2">
                <HeadingSmall
                    title="Profile information"
                    description="Update your name and email address"
                />

                <Form
                    v-bind="ProfileController.update.form()"
                    class="mt-4"
                    v-slot="{ errors, processing, recentlySuccessful }"
                >
                    <v-text-field
                        id="name"
                        name="name"
                        required
                        autocomplete="name"
                        placeholder="John Doe"
                        density="compact"
                        label="Full Name"
                        persistent-placeholder
                        :model-value="user.name"
                        :error-messages="errors.name"
                    />
                    <v-text-field
                        id="email"
                        name="email"
                        required
                        autocomplete="email"
                        placeholder="john@doe.com"
                        density="compact"
                        label="Email Address"
                        persistent-placeholder
                        :model-value="user.email"
                        :error-messages="errors.email"
                    />

                    <div v-if="mustVerifyEmail && !user.email_verified_at">
                        <p class="text-body-2 text-medium-emphasis">
                            Your email address is unverified.
                            <base-link
                                :href="send()"
                                as="button"
                                class="text-decoration-underline"
                            >
                                Click here to resend the verification email.
                            </base-link>
                        </p>

                        <div
                            v-if="status === 'verification-link-sent'"
                            class="text-body-2 font-weight-medium text-success mt-2"
                        >
                            A new verification link has been sent to your email
                            address.
                        </div>
                    </div>

                    <div class="d-flex align-center ga-2">
                        <v-btn
                            type="submit"
                            text="Save"
                            color="primary"
                            data-test="update-profile-button"
                            class="text-body-2"
                            :loading="processing"
                        />

                        <v-slide-x-transition>
                            <p
                                v-show="recentlySuccessful"
                                class="text-body-2 text-success"
                            >
                                Saved.
                            </p>
                        </v-slide-x-transition>
                    </div>
                </Form>
            </div>

            <DeleteUser />
        </SettingsLayout>
    </AppLayout>
</template>
