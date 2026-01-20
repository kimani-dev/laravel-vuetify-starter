<script setup lang="ts">
const props = defineProps<{
    class?: string;
}>();
</script>

<template>
    <div :class="`placeholder-pattern ${props.class}`"></div>
</template>

<style scoped>
.placeholder-pattern {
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
</style>
