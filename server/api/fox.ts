export default defineEventHandler(async () => {
    const fox = await $fetch('https://randomfox.ca/floof/');

    if (!fox) return;
    return fox;
});
