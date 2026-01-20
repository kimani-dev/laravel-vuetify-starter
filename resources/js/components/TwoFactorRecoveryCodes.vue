<script setup lang="ts">
import AlertError from "@/components/AlertError.vue";
import { useTwoFactorAuth } from "@/composables/useTwoFactorAuth";
import { regenerateRecoveryCodes } from "@/routes/two-factor";
import { Form } from "@inertiajs/vue3";
import { nextTick, onMounted, ref, useTemplateRef } from "vue";

const { recoveryCodesList, fetchRecoveryCodes, errors } = useTwoFactorAuth();
const isRecoveryCodesVisible = ref<boolean>(false);
const recoveryCodeSectionRef = useTemplateRef("recoveryCodeSectionRef");

const toggleRecoveryCodesVisibility = async () => {
    if (!isRecoveryCodesVisible.value && !recoveryCodesList.value.length) {
        await fetchRecoveryCodes();
    }

    isRecoveryCodesVisible.value = !isRecoveryCodesVisible.value;

    if (isRecoveryCodesVisible.value) {
        await nextTick();
        recoveryCodeSectionRef.value?.scrollIntoView({ behavior: "smooth" });
    }
};

onMounted(async () => {
    if (!recoveryCodesList.value.length) {
        await fetchRecoveryCodes();
    }
});
</script>

<template>
    <v-card
        prepend-icon="mdi-lock-outline"
        title="2FA Recovery Codes"
        rounded="lg"
    >
        <v-card-text>
            <p class="text-body-2 text-medium-emphasis">
                Recovery codes let you regain access if you lose your 2FA
                device. Store them in a secure password manager.
            </p>

            <div class="d-flex align-center justify-space-between mt-2">
                <v-btn
                    :prepend-icon="
                        isRecoveryCodesVisible
                            ? 'mdi-eye-off-outline'
                            : 'mdi-eye-outline'
                    "
                    flat
                    :text="`${isRecoveryCodesVisible ? 'Hide' : 'View'} Recovery Codes`"
                    color="primary"
                    class="text-body-2"
                    @click="toggleRecoveryCodesVisibility"
                />
                <v-fade-transition>
                    <Form
                        v-if="
                            isRecoveryCodesVisible && recoveryCodesList.length
                        "
                        v-bind="regenerateRecoveryCodes.form()"
                        method="post"
                        :options="{ preserveScroll: true }"
                        @success="fetchRecoveryCodes"
                        #default="{ processing }"
                    >
                        <v-btn
                            prepend-icon="mdi-sync"
                            type="submit"
                            variant="tonal"
                            :loading="processing"
                            text="Regenerate Codes"
                            class="text-body-2"
                        />
                    </Form>
                </v-fade-transition>
            </div>

            <v-expand-transition>
                <div v-if="isRecoveryCodesVisible">
                    <div v-if="errors?.length" class="mt-2">
                        <AlertError :errors="errors" />
                    </div>
                    <v-sheet v-else color="background" class="pa-3 mt-2">
                        <div
                            v-for="(code, index) in recoveryCodesList"
                            :key="index"
                            style="font-family: monospace"
                        >
                            {{ code }}
                        </div>
                    </v-sheet>

                    <p class="text-caption text-medium-emphasis mt-2">
                        Each recovery code can be used once to access your
                        account and will be removed after use. If you need more,
                        click
                        <span class="font-weight-bold">Regenerate Codes</span>
                        above.
                    </p>
                </div>
            </v-expand-transition>
        </v-card-text>
    </v-card>
</template>
