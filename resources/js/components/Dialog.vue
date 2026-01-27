<script setup lang="ts">
import { useDisplay } from "vuetify";
const showDialog = defineModel<boolean>("modelValue", {
    default: false,
});
defineProps<{
    title: string;
    subtitle?: string;
    actionButtonText?: string;
    actionButtonColor?: string;
    width?: string;
    icon?: string;
    avatar?: string;
    hideActions?: boolean;
    loading?: boolean;
}>();
const emit = defineEmits<{
    actionButtonClick: [];
    dialogClosed: [];
}>();

const display = useDisplay();
function closeDialog() {
    showDialog.value = false;
    emit("dialogClosed");
}
</script>

<template>
    <v-dialog v-model="showDialog" scrollable>
        <template #activator="{ props: dialogProps }">
            <slot name="activator" :props="dialogProps" />
        </template>

        <v-card
            :title
            :subtitle
            :prepend-icon="icon"
            :prepend-avatar="avatar"
            class="mx-auto rounded-lg"
            :width="display.mobile.value ? '100%' : width ? width : '50%'"
        >
            <template #append>
                <slot name="append">
                    <v-icon
                        icon="mdi-close"
                        size="small"
                        @click="closeDialog"
                    />
                </slot>
            </template>
            <template #text>
                <slot />
            </template>
            <template v-if="!hideActions" #actions>
                <slot name="actions">
                    <div class="d-flex align-center ga-2 w-100 justify-end">
                        <v-btn
                            variant="outlined"
                            border="thin"
                            text="Cancel"
                            class="text-body-2"
                            :disabled="loading"
                            @click="closeDialog"
                        />
                        <v-btn
                            variant="elevated"
                            :color="actionButtonColor ?? 'primary'"
                            :text="actionButtonText ?? 'Ok'"
                            :loading
                            class="text-body-2"
                            @click="$emit('actionButtonClick')"
                        />
                    </div>
                </slot>
            </template>
        </v-card>
    </v-dialog>
</template>

<style scoped>
.blur-dialog .v-card {
    backdrop-filter: blur(12px);
    background-color: rgba(255, 255, 255, 0.85);
}
</style>
