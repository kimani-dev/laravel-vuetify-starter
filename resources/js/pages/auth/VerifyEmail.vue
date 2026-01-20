<script setup lang="ts">
import TextLink from "@/components/TextLink.vue";
import AuthLayout from "@/layouts/AuthLayout.vue";
import { logout } from "@/routes";
import { send } from "@/routes/verification";
import { Form, Head } from "@inertiajs/vue3";

defineProps<{
    status?: string;
}>();
</script>

<template>
    <AuthLayout
        title="Verify email"
        description="Please verify your email address by clicking on the link we just emailed to you."
    >
        <Head title="Email verification" />

        <div
            v-if="status === 'verification-link-sent'"
            class="text-body-2 font-weight-medium text-success mb-4 text-center"
        >
            A new verification link has been sent to the email address you
            provided during registration.
        </div>

        <Form
            v-bind="send.form()"
            class="py-2 text-center"
            v-slot="{ processing }"
        >
            <v-btn
                text="Resend verification email"
                color="success"
                :loading="processing"
                class="text-body-2"
                flat
            />

            <TextLink
                :href="logout()"
                as="button"
                class="mx-auto block text-sm"
            >
                Log out
            </TextLink>
        </Form>
    </AuthLayout>
</template>
