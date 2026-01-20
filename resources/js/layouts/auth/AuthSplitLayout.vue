<script setup lang="ts">
import AppLogoIcon from "@/components/AppLogoIcon.vue";
import { home } from "@/routes";
import { usePage } from "@inertiajs/vue3";

const page = usePage();
const name = page.props.name;
const quote = page.props.quote;

defineProps<{
    title?: string;
    description?: string;
}>();
</script>

<template>
    <v-row class="ma-0 h-screen" no-gutters>
        <v-col cols="6">
            <v-theme-provider theme="dark" with-background class="h-100 pa-2">
                <div class="d-flex flex-column justify-space-between h-100">
                    <base-link :href="home()">
                        <div class="d-flex align-center ga-2">
                            <AppLogoIcon />
                            {{ name }}
                        </div>
                    </base-link>
                    <div v-if="quote">
                        <blockquote>
                            <p class="text-subtitle-1 font-weight-medium">
                                &ldquo;{{ quote.message }}&rdquo;
                            </p>
                            <footer
                                class="text-subtitle-2 text-medium-emphasis"
                            >
                                {{ quote.author }}
                            </footer>
                        </blockquote>
                    </div>
                </div>
            </v-theme-provider>
        </v-col>

        <v-col cols="6">
            <div class="d-flex align-center h-100 justify-center">
                <div class="d-flex w-50 flex-col text-center">
                    <h1 v-if="title" class="text-h6">{{ title }}</h1>
                    <p
                        v-if="description"
                        class="text-subtitle-2 text-medium-emphasis"
                    >
                        {{ description }}
                    </p>

                    <div class="mt-3 px-10 py-8">
                        <slot />
                    </div>
                </div>
            </div>
        </v-col>
    </v-row>
</template>
