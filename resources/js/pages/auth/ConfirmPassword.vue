<script setup lang="ts">
import PasswordInput from "@/components/PasswordInput.vue";
import AuthLayout from "@/layouts/AuthLayout.vue";
import { store } from "@/routes/password/confirm";
import { Form, Head } from "@inertiajs/vue3";
</script>

<template>
    <AuthLayout
        title="Confirm your password"
        description="This is a secure area of the application. Please confirm your password before continuing."
    >
        <Head title="Confirm password" />

        <Form
            v-bind="store.form()"
            reset-on-success
            v-slot="{ errors, processing }"
        >
            <div class="ga-2">
                <PasswordInput
                    id="password"
                    name="password"
                    required
                    autocomplete="current-password"
                    autofocus
                    label="Password"
                    density="compact"
                    placeholder="Password"
                    persistent-placeholder
                    :error-messages="errors.password"
                />

                <v-btn
                    type="submit"
                    text="Confirm Password"
                    data-test="confirm-password-button"
                    block
                    color="primary"
                    class="text-body-2"
                    :loading="processing"
                />
            </div>
        </Form>
    </AuthLayout>
</template>
