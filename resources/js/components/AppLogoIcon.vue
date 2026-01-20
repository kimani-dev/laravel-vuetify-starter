<script setup lang="ts">
defineOptions({
    inheritAttrs: false,
});

interface Props {
    size?: string | number;
}

withDefaults(defineProps<Props>(), {
    size: 30,
});
</script>

<template>
    <v-icon icon="mdi-laravel" :size />
</template>
