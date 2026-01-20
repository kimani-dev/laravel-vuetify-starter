<script setup lang="ts">
import PasswordInput from "@/components/PasswordInput.vue";
import AuthBase from "@/layouts/AuthLayout.vue";
import { register } from "@/routes";
import { store } from "@/routes/login";
import { request } from "@/routes/password";
import { Form, Head } from "@inertiajs/vue3";

defineProps<{
    status?: string;
    canResetPassword: boolean;
    canRegister: boolean;
}>();
</script>

<template>
    <AuthBase
        title="Log in to your account"
        description="Enter your email and password below to log in"
    >
        <Head title="Log in" />

        <div
            v-if="status"
            class="text-body-2 font-weight-medium text-success mb-4 text-center"
        >
            {{ status }}
        </div>

        <Form
            v-bind="store.form()"
            :reset-on-success="['password']"
            v-slot="{ errors, processing }"
            class="d-flex flex-column ga-1"
        >
            <v-text-field
                id="email"
                type="email"
                name="email"
                label="Email Address"
                density="compact"
                placeholder="email@example.com"
                autofocus
                required
                autocomplete="email"
                :error-messages="errors.email"
                persistent-placeholder
                value="admin@test.com"
            />

            <div
                v-if="canResetPassword"
                class="d-flex align-center mb-1 justify-end"
            >
                <base-link
                    :href="request()"
                    class="text-body-2 text-decoration-underline"
                >
                    Forgot password?
                </base-link>
            </div>

            <PasswordInput
                id="password"
                name="password"
                label="Password"
                density="compact"
                placeholder="password"
                required
                :error-messages="errors.password"
                persistent-placeholder
            />

            <v-checkbox
                id="remember"
                name="remember"
                label="Remember Me"
                hide-details="auto"
                density="comfortable"
                color="primary"
            />

            <v-btn
                text="Log in"
                class="text-body-1"
                color="primary"
                type="submit"
                data-test="login-button"
                :loading="processing"
            />

            <p v-if="canRegister" class="text-subtitle-2 text-center">
                <span class="text-medium-emphasis">
                    Don't have an account?
                </span>
                <base-link :href="register()" class="text-decoration-underline">
                    Sign Up
                </base-link>
            </p>
        </Form>
    </AuthBase>
</template>
