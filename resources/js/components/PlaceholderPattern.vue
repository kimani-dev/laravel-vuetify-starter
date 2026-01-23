<script setup lang="ts">
const props = defineProps<{
    class?: string;
}>();
</script>

<template>
    <div :class="`placeholder-pattern-${$vuetify.theme.name} ${props.class}`" />
</template>

<style scoped>
.placeholder-pattern-light {
    background-image: repeating-linear-gradient(
        115deg,
        #d0d0d0 0px,
        #d0d0d0 1px,
        #ffffff 1px,
        #ffffff 6px
    );
    width: 100%;
    height: 100%;
}

.placeholder-pattern-dark {
    background-image: repeating-linear-gradient(
        115deg,
        #4c4c4c 0px,
        #4c4c4c 1px,
        #0f0f0f 1px,
        #0f0f0f 6px
    );
    width: 100%;
    height: 100%;
}
</style>
