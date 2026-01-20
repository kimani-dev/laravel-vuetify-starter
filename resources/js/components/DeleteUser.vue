<script setup lang="ts">
import ProfileController from "@/actions/App/Http/Controllers/Settings/ProfileController";
import { Form } from "@inertiajs/vue3";
import { ref, useTemplateRef } from "vue";

// Components
import HeadingSmall from "@/components/HeadingSmall.vue";
import Dialog from "./Dialog.vue";
import PasswordInput from "./PasswordInput.vue";

const passwordInput = useTemplateRef("passwordInput");
const passwordForm = ref();

const deleteConfirmDialog = ref(false);
</script>

<template>
    <div class="mt-10">
        <HeadingSmall
            title="Delete account"
            description="Delete your account and all of its resources"
        />

        <v-card
            color="error"
            variant="tonal"
            border="sm"
            class="mt-3 rounded-lg"
        >
            <v-card-text>
                <p class="text-subtitle-1 font-weight-medium">Warning</p>
                <p class="text-body-2">
                    Please proceed with caution, this cannot be undone.
                </p>
                <v-btn
                    text="Delete Account"
                    color="error"
                    data-test="delete-user-button"
                    class="text-body-2 mt-3"
                    @click="deleteConfirmDialog = true"
                />
            </v-card-text>
        </v-card>

        <Dialog
            v-model="deleteConfirmDialog"
            title="Are you sure you want to delete your account?"
            width="30%"
            action-button-text="Delete Account"
            action-button-color="error"
            :loading="passwordForm?.processing"
            @dialog-closed="
                (passwordForm?.clearErrors(), passwordForm?.reset())
            "
            @action-button-click="passwordForm?.submit()"
        >
            <Form
                v-bind="ProfileController.destroy.form()"
                reset-on-success
                @error="() => passwordInput?.$el?.focus()"
                :options="{
                    preserveScroll: true,
                }"
                class="ga-2"
                ref="passwordForm"
                v-slot="{ errors }"
            >
                <p class="text-body-2 text-medium-emphasis mt-2 mb-5">
                    Once your account is deleted, all of its resources and data
                    will also be permanently deleted. Please enter your password
                    to confirm you would like to permanently delete your
                    account.
                </p>

                <PasswordInput
                    ref="passwordInput"
                    id="password"
                    name="password"
                    label="Password"
                    density="compact"
                    placeholder="password"
                    required
                    :error-messages="errors.password"
                    persistent-placeholder
                />
            </Form>
        </Dialog>
    </div>
</template>
