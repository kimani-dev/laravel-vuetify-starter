<script setup lang="ts">
import TextLink from "@/components/TextLink.vue";
import AuthLayout from "@/layouts/AuthLayout.vue";
import { login } from "@/routes";
import { email } from "@/routes/password";
import { Form, Head } from "@inertiajs/vue3";

defineProps<{
    status?: string;
}>();
</script>

<template>
    <AuthLayout
        title="Forgot password"
        description="Enter your email to receive a password reset link"
    >
        <Head title="Forgot password" />

        <div
            v-if="status"
            class="text-body-2 font-weight-medium text-success mb-4 text-center"
        >
            {{ status }}
        </div>

        <div class="ga-6">
            <Form v-bind="email.form()" v-slot="{ errors, processing }">
                <v-text-field
                    id="email"
                    type="email"
                    name="email"
                    autocomplete="off"
                    autofocus
                    label="Email address"
                    density="compact"
                    placeholder="email@example.com"
                    persistent-placeholder
                    :error-messages="errors.email"
                />

                <v-btn
                    type="submit"
                    text="Email password reset link"
                    data-test="email-password-reset-link-button"
                    :loading="processing"
                    block
                    class="text-body-2"
                    color="primary"
                />
            </Form>

            <div class="text-body-2 text-medium-emphasis mt-1 text-center">
                <span>Or, return to </span>
                <TextLink :href="login()">log in</TextLink>
            </div>
        </div>
    </AuthLayout>
</template>
