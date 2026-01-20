<script setup lang="ts">
import { computed, onMounted, ref } from "vue";
import { useDisplay } from "vuetify";

const { xlAndUp } = useDisplay();

const isClient = ref(false);
onMounted(() => {
    isClient.value = true;
});

const responsiveClass = computed(() =>
    isClient.value && xlAndUp.value
        ? "align-centerfill-height mx-auto w-100"
        : undefined,
);
</script>

<template>
    <v-responsive
        :max-width="isClient && xlAndUp ? 1300 : '100%'"
        :class="responsiveClass"
        class="pa-md-2 h-100"
    >
        <slot />
    </v-responsive>
</template>
