<script setup lang="ts">
import { computed, ref } from "vue";

defineProps<{
    label: string;
    placeholder?: string;
    rules?: any[];
    errorMessages?: string | string[];
    id?: string;
    density?: "default" | "comfortable" | "compact";
    name?: string;
    autocomplete?: string;
    persistentPlaceholder?: boolean;
}>();

const password = defineModel<string>("modelValue");

const hidePassword = ref(false);
const appendInnerIcon = computed(() =>
    hidePassword.value ? "mdi-eye-off-outline" : "mdi-eye-outline",
);
</script>

<template>
    <v-text-field
        v-model="password"
        :id
        :name
        :label
        :autocomplete
        :density
        :error-messages
        :append-inner-icon
        :placeholder
        :persistent-placeholder
        :rules
        :type="hidePassword ? 'text' : 'password'"
        @click:append-inner="hidePassword = !hidePassword"
    />
</template>
