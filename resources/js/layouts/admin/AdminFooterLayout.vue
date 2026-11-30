<script setup lang="ts">
interface Props {
    appName: string;
    year: string | number;
    poweredBy: string;
}

const props = defineProps<Props>();
</script>

<template>
    <footer
        class="flex items-center justify-between px-4 py-3 text-xs text-muted-foreground bg-card border-t border-border"
    >
        <span>&copy; {{ props.year }} {{ props.appName }}</span>
        <span>Powered by {{ props.poweredBy }}</span>
    </footer>
</template>
