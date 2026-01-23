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
        <div class="d-flex align-center ga-5 flex-column pa-3 pa-md-0">
            <base-link :href="home()">
                <AppLogoIcon :size="40" />
            </base-link>

            <v-card rounded="xl">
                <v-card-title>
                    <div class="px-md-10 pt-8 text-center">
                        <p class="text-h6 font-weight-medium">
                            {{ title }}
                        </p>
                        <p class="text-subtitle-2 text-medium-emphasis text-wrap">
                            {{ description }}
                        </p>
                    </div>
                </v-card-title>

                <v-card-text class="px-md-10 py-md-8">
                    <slot />
                </v-card-text>
            </v-card>
        </div>
    </div>
</template>
