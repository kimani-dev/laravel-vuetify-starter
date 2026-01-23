<script setup lang="ts">
import AppLogoIcon from "@/components/AppLogoIcon.vue";
</script>

<template>
    <v-list-item>
        <template #prepend>
            <v-theme-provider
                :theme="$vuetify.theme.current.dark ? 'light' : 'dark'"
                with-background
                class="pa-1 mr-2 rounded-lg"
            >
                <AppLogoIcon size="24" />
            </v-theme-provider>
        </template>

        <template #title>
            <p class="text-body-2 font-weight-bold">Laravel Starter Kit</p>
        </template>
    </v-list-item>
</template>
