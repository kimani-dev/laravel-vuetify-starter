<script setup lang="ts">
import AlertError from "@/components/AlertError.vue";
import { useTwoFactorAuth } from "@/composables/useTwoFactorAuth";
import { confirm } from "@/routes/two-factor";
import { Form } from "@inertiajs/vue3";
import { useClipboard } from "@vueuse/core";
import { computed, nextTick, ref, useTemplateRef, watch } from "vue";
import Dialog from "./Dialog.vue";

interface Props {
    requiresConfirmation: boolean;
    twoFactorEnabled: boolean;
}

const props = defineProps<Props>();
const isOpen = defineModel<boolean>("isOpen");

const { copy, copied } = useClipboard();
const { qrCodeSvg, manualSetupKey, clearSetupData, fetchSetupData, errors } =
    useTwoFactorAuth();

const showVerificationStep = ref(false);
const code = ref<string>("");

const pinInputRef = useTemplateRef("pinInputRef");

const modalConfig = computed<{
    title: string;
    description: string;
    buttonText: string;
}>(() => {
    if (props.twoFactorEnabled) {
        return {
            title: "Two-Factor Authentication Enabled",
            description:
                "Two-factor authentication is now enabled. Scan the QR code or enter the setup key in your authenticator app.",
            buttonText: "Close",
        };
    }

    if (showVerificationStep.value) {
        return {
            title: "Verify Authentication Code",
            description: "Enter the 6-digit code from your authenticator app",
            buttonText: "Continue",
        };
    }

    return {
        title: "Enable Two-Factor Authentication",
        description:
            "To finish enabling two-factor authentication, scan the QR code or enter the setup key in your authenticator app",
        buttonText: "Continue",
    };
});

const handleModalNextStep = () => {
    if (props.requiresConfirmation) {
        showVerificationStep.value = true;

        nextTick(() => {
            pinInputRef.value?.focus();
        });

        return;
    }

    clearSetupData();
    isOpen.value = false;
};

const resetModalState = () => {
    if (props.twoFactorEnabled) {
        clearSetupData();
    }

    showVerificationStep.value = false;
    code.value = "";
};

watch(
    () => isOpen.value,
    async (isOpen) => {
        if (!isOpen) {
            resetModalState();
            return;
        }

        if (!qrCodeSvg.value) {
            await fetchSetupData();
        }
    },
);
</script>

<template>
    <Dialog
        v-model="isOpen"
        width="40%"
        icon="mdi-qrcode-scan"
        :title="modalConfig.title"
        hide-actions
    >
        <p class="text-body-2 text-medium-emphasis my-3 text-center">
            {{ modalConfig.description }}
        </p>

        <div class="d-flex flex-column align-center ga-3 justify-center">
            <template v-if="!showVerificationStep">
                <AlertError v-if="errors?.length" :errors="errors" />
                <template v-else>
                    <v-sheet
                        height="250"
                        width="250"
                        color="background"
                        rounded="lg"
                        border="thin"
                        class="d-flex align-center justify-center"
                    >
                        <v-progress-circular v-if="false" indeterminate />
                        <div v-else v-html="qrCodeSvg" />
                    </v-sheet>

                    <v-btn
                        :text="modalConfig.buttonText"
                        block
                        color="primary"
                        class="text-body-1"
                        @click="handleModalNextStep"
                    />

                    <!-- or enter code manually -->
                    <div class="d-flex ga-2 align-center mt-2">
                        <v-divider />
                        <p class="text-subtitle-1 text-no-wrap">
                            or, enter the code manually
                        </p>
                        <v-divider />
                    </div>

                    <div
                        v-if="!manualSetupKey"
                        class="d-flex pa-2 w-100 justify-center rounded-lg bg-background"
                    >
                        <v-progress-circular
                            indeterminate
                            size="small"
                            width="2"
                        />
                    </div>
                    <v-text-field
                        v-else
                        :model-value="manualSetupKey"
                        hide-details="auto"
                        density="compact"
                        rounded="lg"
                        readonly
                        class="w-100"
                    >
                        <template #append-inner>
                            <v-icon
                                v-if="copied"
                                icon="mdi-check"
                                size="small"
                                color="success"
                                @click="copy(manualSetupKey || '')"
                            />
                            <v-icon
                                v-else
                                icon="mdi-content-copy"
                                size="small"
                                @click="copy(manualSetupKey || '')"
                            />
                        </template>
                    </v-text-field>
                </template>
            </template>

            <template v-else>
                <Form
                    v-bind="confirm.form()"
                    reset-on-error
                    @finish="code = ''"
                    @success="isOpen = false"
                    v-slot="{ errors, processing }"
                >
                    <input type="hidden" name="code" :value="code" />
                    <v-otp-input
                        id="otp"
                        ref="pinInputRef"
                        v-model="code"
                        length="6"
                        :disabled="processing"
                        :error="!!errors?.confirmTwoFactorAuthentication?.code"
                    />

                    <div class="d-flex align-center ga-2 justify-center">
                        <v-btn
                            text="Back"
                            variant="outlined"
                            class="text-body-2"
                            @click="showVerificationStep = false"
                            :disabled="processing"
                        />
                        <v-btn
                            type="submit"
                            text="Confirm"
                            class="text-body-2"
                            color="primary"
                            :disabled="processing || code.length < 6"
                        />
                    </div>
                </Form>
            </template>
        </div>
    </Dialog>
</template>
