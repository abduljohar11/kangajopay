<script setup lang="ts">
interface Props {
    open: boolean;
    appName?: string;
}

const props = withDefaults(defineProps<Props>(), {
    appName: "",
});
</script>

<template>
    <div class="pt-3 px-2.5 pb-2 shrink-0">
        <div
            :class="[
                'flex items-center h-11 px-2 rounded-lg transition-all duration-300 ease-in-out',
                props.open ? 'gap-3 justify-start' : 'gap-0 justify-center',
            ]"
        >
            <!-- Ganti isi span ini dengan <img src="..." /> atau SVG logo aplikasi -->
            <span
                class="flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground text-xs font-semibold shrink-0"
            >
                {{ (props.appName || "A").charAt(0).toUpperCase() }}
            </span>

            <span
                :class="[
                    'text-sm font-semibold text-sidebar-foreground whitespace-nowrap transition-all duration-200 overflow-hidden',
                    props.open ? 'max-w-38 opacity-100' : 'max-w-0 opacity-0',
                ]"
            >
                {{ props.appName || "Admin" }}
            </span>
        </div>
    </div>
</template>
