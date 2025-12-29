<template>
    <nuxt-img
        v-if="randomFox"
        :src="randomFox.img"
        class="fox-img"
    />
</template>

<script setup lang="ts">
    import { useFox } from '~/composable/useFox';

    const { randomFox } = await useFox();
</script>

<style scoped>
    .fox-img {
        min-height: 300px;
    }
</style>
