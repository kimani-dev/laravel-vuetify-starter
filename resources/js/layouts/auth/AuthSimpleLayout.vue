<script setup lang="ts">
import AppLogoIcon from "@/components/AppLogoIcon.vue";
import { home } from "@/routes";

defineProps<{
    title?: string;
    description?: string;
}>();
</script>

<template>
    <div class="d-flex align-center bg-background h-screen justify-center">
        <div class="d-flex align-center px-10 flex-col">
            <base-link :href="home()">
                <AppLogoIcon :size="40" />
            </base-link>

            <div>
                <div class="px-15 pt-3 text-center">
                    <p class="text-h6 font-weight-medium">
                        {{ title }}
                    </p>
                    <p class="text-subtitle-2 text-medium-emphasis">
                        {{ description }}
                    </p>
                </div>
            </div>

            <div class="w-100 px-15 py-10">
                <slot />
            </div>
        </div>
    </div>
</template>
