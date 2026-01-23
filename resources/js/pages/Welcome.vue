<script setup lang="ts">
import Responsive from "@/layouts/Responsive.vue";
import { dashboard, login, register } from "@/routes";
import { Head } from "@inertiajs/vue3";

withDefaults(
    defineProps<{
        canRegister: boolean;
    }>(),
    {
        canRegister: true,
    },
);
</script>

<template>
    <Head title="Welcome">
        <link rel="preconnect" href="https://rsms.me/" />
        <link rel="stylesheet" href="https://rsms.me/inter/inter.css" />
    </Head>

    <v-layout class="d-flex align-center h-screen justify-center">
        <v-app-bar flat>
            <responsive>
                <div class="d-flex align-center ga-2 pa-3 w-100 justify-end">
                    <div v-if="$page.props.auth.user">
                        <base-link :href="dashboard()">
                            <v-btn
                                text="Dashboard"
                                variant="outlined"
                                border="thin"
                                size="small"
                            />
                        </base-link>
                    </div>
                    <div v-else class="d-flex ga-2 align-center">
                        <base-link :href="login()">
                            <v-btn
                                text="Log In"
                                variant="outlined"
                                border="thin"
                                size="small"
                            />
                        </base-link>
                        <base-link v-if="canRegister" :href="register()">
                            <v-btn
                                text="Register"
                                variant="outlined"
                                border="thin"
                                size="small"
                                @click="register()"
                            />
                        </base-link>
                    </div>
                </div>
            </responsive>
        </v-app-bar>

        <v-main>
            <responsive>
                <v-card variant="outlined" border="thin" class="w-md-75 w-100 mx-2 mx-md-auto">
                    <v-row>
                        <v-col cols="12" md="6">
                            <v-card flat>
                                <v-card-text class="pa-10">
                                    <p class="text-body-2 font-weight-bold">
                                        Let's get started
                                    </p>
                                    <p
                                        class="text-body-2 text-medium-emphasis mt-2"
                                    >
                                        Laravel has an incredibly rich
                                        ecosystem.
                                        <br />
                                        We suggest starting with the following.
                                    </p>

                                    <v-timeline
                                        side="end"
                                        density="compact"
                                        class="mt-3"
                                        truncate-line="both"
                                    >
                                        <v-timeline-item
                                            size="x-small"
                                            dot-color="white"
                                            icon="mdi-circle"
                                            icon-color="grey-lighten-2"
                                        >
                                            <p class="text-body-2">
                                                Read the

                                                <a
                                                    href="https://laravel.com/docs"
                                                    class="text-decoration-underline text-laravel-primary"
                                                >
                                                    Documentation
                                                    <v-icon
                                                        icon="mdi-open-in-new"
                                                        size="x-small"
                                                    />
                                                </a>
                                            </p>
                                        </v-timeline-item>
                                        <v-timeline-item
                                            size="x-small"
                                            dot-color="white"
                                            icon="mdi-circle"
                                            icon-color="grey-lighten-2"
                                        >
                                            <p class="text-body-2">
                                                Read the
                                                <a
                                                    href="https://laracasts.com"
                                                    class="text-decoration-underline text-laravel-primary"
                                                >
                                                    Laracasts
                                                    <v-icon
                                                        icon="mdi-open-in-new"
                                                        size="x-small"
                                                    />
                                                </a>
                                            </p>
                                        </v-timeline-item>
                                    </v-timeline>

                                    <v-btn
                                        text="Deploy Now"
                                        href="https://cloud.laravel.com"
                                        target="_blank"
                                        class="text-capitalize text-subtitle-2 mt-3"
                                        color="black"
                                    />
                                </v-card-text>
                            </v-card>
                        </v-col>
                        <v-col cols="12" md="6">
                            <div
                                class="pa-3 position-relative d-flex align-center justify-center overflow-hidden"
                                style="
                                    min-height: 400px;
                                    border-radius: 0 8px 8px 0;
                                    background-color: #fff2f2;
                                "
                            >
                                <div
                                    class="position-absolute"
                                    style="top: -10%; left: -10%; opacity: 0.4"
                                >
                                    <svg
                                        width="300"
                                        height="300"
                                        viewBox="0 0 200 200"
                                        fill="none"
                                        xmlns="http://www.w3.org/2000/svg"
                                    >
                                        <circle
                                            cx="100"
                                            cy="100"
                                            r="100"
                                            fill="url(#paint0_radial)"
                                        />
                                        <defs>
                                            <radialGradient
                                                id="paint0_radial"
                                                cx="0"
                                                cy="0"
                                                r="1"
                                                gradientUnits="userSpaceOnUse"
                                                gradientTransform="translate(100 100) rotate(90) scale(100)"
                                            >
                                                <stop
                                                    stop-color="#FF2D20"
                                                    stop-opacity="0.1"
                                                />
                                                <stop
                                                    offset="1"
                                                    stop-color="#FF2D20"
                                                    stop-opacity="0"
                                                />
                                            </radialGradient>
                                        </defs>
                                    </svg>
                                </div>

                                <div class="z-10 text-center">
                                    <v-icon
                                        icon="mdi-laravel"
                                        size="100"
                                        color="#f63101"
                                    />
                                    <h2
                                        class="text-h4 font-weight-black text-black"
                                    >
                                        Laravel
                                        <span class="text-laravel-primary"
                                            >12</span
                                        >
                                    </h2>
                                    <p
                                        class="text-caption text-medium-emphasis mt-1"
                                    >
                                        The PHP Framework for Web Artisans
                                    </p>
                                </div>

                                <div
                                    class="position-absolute"
                                    style="bottom: 10px; right: 10px"
                                >
                                    <v-chip
                                        size="x-small"
                                        variant="tonal"
                                        color="red-darken-4"
                                        class="font-weight-bold"
                                    >
                                        V12.0.0
                                    </v-chip>
                                </div>
                            </div>
                        </v-col>
                    </v-row>
                </v-card>
            </responsive>
        </v-main>
    </v-layout>
</template>

<style scoped>
.text-laravel-primary {
    color: #f63101;
}
</style>
