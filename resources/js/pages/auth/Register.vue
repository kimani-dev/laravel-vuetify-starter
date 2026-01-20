<script setup lang="ts">
import PasswordInput from "@/components/PasswordInput.vue";
import TextLink from "@/components/TextLink.vue";
import AuthBase from "@/layouts/AuthLayout.vue";
import { login } from "@/routes";
import { store } from "@/routes/register";
import { Form, Head } from "@inertiajs/vue3";
</script>

<template>
    <AuthBase
        title="Create an account"
        description="Enter your details below to create your account"
    >
        <Head title="Register" />

        <Form
            v-bind="store.form()"
            :reset-on-success="['password', 'password_confirmation']"
            v-slot="{ errors, processing }"
            class="d-flex flex-column"
        >
            <v-text-field
                id="name"
                name="name"
                type="text"
                required
                autofocus
                autocomplete="name"
                density="compact"
                label="Name"
                placeholder="John doe"
                persistent-placeholder
                :error-messages="errors.name"
            />
            <v-text-field
                id="email"
                type="email"
                required
                autocomplete="email"
                name="email"
                density="compact"
                label="Email address"
                placeholder="email@example.com"
                persistent-placeholder
                :error-messages="errors.email"
            />
            <PasswordInput
                id="password"
                name="password"
                label="Password"
                autocomplete="new-password"
                placeholder="Password"
                persistent-placeholder
                density="compact"
                :error-messages="errors.password"
            />
            <PasswordInput
                id="password_confirmation"
                name="password_confirmation"
                label="Confirm Password"
                autocomplete="new-password"
                placeholder="Confirm password"
                persistent-placeholder
                required
                density="compact"
                :error-messages="errors.password_confirmation"
            />

            <v-btn type="submit" text="Create Account" color="primary" class="text-body-2" :loading="processing" />

            <div class="text-center text-body-2 mt-1 text-medium-emphasis">
                Already have an account?
                <TextLink :href="login()"> Log in </TextLink>
            </div>
        </Form>
    </AuthBase>
</template>
