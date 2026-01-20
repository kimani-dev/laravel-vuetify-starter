<script setup lang="ts">
import PasswordInput from "@/components/PasswordInput.vue";
import AuthLayout from "@/layouts/AuthLayout.vue";
import { update } from "@/routes/password";
import { Form, Head } from "@inertiajs/vue3";
import { ref } from "vue";

const props = defineProps<{
    token: string;
    email: string;
}>();

const inputEmail = ref(props.email);
</script>

<template>
    <AuthLayout
        title="Reset password"
        description="Please enter your new password below"
    >
        <Head title="Reset password" />

        <Form
            v-bind="update.form()"
            :transform="(data) => ({ ...data, token, email })"
            :reset-on-success="['password', 'password_confirmation']"
            v-slot="{ errors, processing }"
        >
            <v-text-field
                v-model="inputEmail"
                id="email"
                type="email"
                name="email"
                autocomplete="email"
                label="Email"
                readonly
                density="compact"
                :error-messages="errors.email"
            />
            <PasswordInput
                id="password"
                name="password"
                autocomplete="new-password"
                autofocus
                placeholder="Password"
                persistent-placeholder
                label="Password"
                density="compact"
                :error-messages="errors.password"
            />
            <PasswordInput
                id="password_confirmation"
                name="password_confirmation"
                autocomplete="new-password"
                placeholder="Confirm password"
                persistent-placeholder
                label="Confirm Password"
                density="compact"
                :error-messages="errors.password_confirmation"
            />

            <v-btn
                type="submit"
                text="Reset Password"
                color="primary"
                class="text-body-2"
                data-test="reset-password-button"
                block
                :loading="processing"
            />
        </Form>
    </AuthLayout>
</template>
