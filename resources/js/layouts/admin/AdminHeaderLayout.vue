<script setup lang="ts">
import { Menu } from "@lucide/vue";

interface Props {
    adminName: string;
}

const props = defineProps<Props>();

const emit = defineEmits<{
    "toggle-sidebar": [];
}>();
</script>

<template>
    <header
        class="flex items-center justify-between h-14 px-4 bg-card text-foreground border-b border-border"
    >
        <button
            type="button"
            aria-label="Toggle sidebar"
            class="p-1.5 rounded-md text-muted-foreground hover:text-foreground hover:bg-accent transition-colors"
            @click="emit('toggle-sidebar')"
        >
            <Menu class="w-5 h-5" />
        </button>

        <span class="text-sm text-muted-foreground">
            Halo,
            <strong class="font-semibold text-foreground">{{
                props.adminName
            }}</strong>
        </span>
    </header>
</template>
