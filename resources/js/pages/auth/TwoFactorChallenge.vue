<script setup lang="ts">
import AuthLayout from "@/layouts/AuthLayout.vue";
import { store } from "@/routes/two-factor/login";
import { Form, Head } from "@inertiajs/vue3";
import { computed, ref } from "vue";

interface AuthConfigContent {
    title: string;
    description: string;
    toggleText: string;
}

const authConfigContent = computed<AuthConfigContent>(() => {
    if (showRecoveryInput.value) {
        return {
            title: "Recovery Code",
            description:
                "Please confirm access to your account by entering one of your emergency recovery codes.",
            toggleText: "login using an authentication code",
        };
    }

    return {
        title: "Authentication Code",
        description:
            "Enter the authentication code provided by your authenticator application.",
        toggleText: "login using a recovery code",
    };
});

const showRecoveryInput = ref<boolean>(false);

const toggleRecoveryMode = (clearErrors: () => void): void => {
    showRecoveryInput.value = !showRecoveryInput.value;
    clearErrors();
    code.value = "";
};

const code = ref<string>("");
</script>

<template>
    <AuthLayout
        :title="authConfigContent.title"
        :description="authConfigContent.description"
    >
        <Head title="Two-Factor Authentication" />

        <div class="space-y-6">
            <template v-if="!showRecoveryInput">
                <Form
                    v-bind="store.form()"
                    class="ga-2"
                    reset-on-error
                    @error="code = ''"
                    #default="{ errors, processing, clearErrors }"
                >
                    <input type="hidden" name="code" :value="code" autofocus />
                    <v-otp-input
                        v-model="code"
                        name="code"
                        :error="!!errors.code"
                        :disabled="processing"
                    />
                    <v-btn
                        type="submit"
                        text="Continue"
                        block
                        color="primary"
                        class="text-body-2"
                        :loading="processing"
                    />
                    <p class="text-medium-emphasis mt-2 text-center">
                        <span>Or you can </span>
                        <button
                            type="button"
                            class="text-decoration-underline"
                            @click="() => toggleRecoveryMode(clearErrors)"
                        >
                            {{ authConfigContent.toggleText }}
                        </button>
                    </p>
                </Form>
            </template>

            <template v-else>
                <Form
                    v-bind="store.form()"
                    class="space-y-4"
                    reset-on-error
                    #default="{ errors, processing, clearErrors }"
                >
                    <v-text-field
                        id="recovery_code"
                        type="text"
                        name="recovery_code"
                        :autofocus="showRecoveryInput"
                        required
                        placeholder="Enter recovery code"
                        persistent-placeholder
                        density="compact"
                        :error-messages="errors.recovery_code"
                    />
                    <v-btn
                        type="submit"
                        text="Continue"
                        color="primary"
                        class="text-body-2"
                        block
                        :loading="processing"
                    />
                    <p class="text-medium-emphasis mt-2 text-center">
                        <span>Or you can </span>
                        <button
                            type="button"
                            class="text-decoration-underline"
                            @click="() => toggleRecoveryMode(clearErrors)"
                        >
                            {{ authConfigContent.toggleText }}
                        </button>
                    </p>
                </Form>
            </template>
        </div>
    </AuthLayout>
</template>
