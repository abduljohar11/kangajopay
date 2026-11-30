<script setup lang="ts">
import { computed, type Component } from "vue";
import { usePage } from "@inertiajs/vue3";
import { LayoutDashboard, LogOut, Users } from "@lucide/vue";
import AdminSidebarBrand from "./AdminSidebarBrand.vue";
// import { Link } from "@inertiajs/vue3"; // Aktifkan saat link sudah siap dipakai

export interface SidebarMenuItem {
    id: string;
    label: string;
    href: string; // Sesuaikan dengan path atau helper Wayfinder saat link diaktifkan
    icon: Component;
}

interface Props {
    open: boolean;
    appName?: string;
    items?: SidebarMenuItem[];
}

const props = withDefaults(defineProps<Props>(), {
    appName: "",
    items: () => [],
});

const emit = defineEmits<{
    logout: [];
}>();

const page = usePage();
const currentPath = computed(() => page.url.split("?")[0]);
</script>

<template>
    <aside
        :class="[
            'flex flex-col h-screen bg-sidebar text-sidebar-foreground border-r border-sidebar-border transition-[width] duration-300 ease-in-out shrink-0 overflow-hidden',
            props.open ? 'w-60' : 'w-16',
        ]"
    >
        <AdminSidebarBrand :open="props.open" :app-name="props.appName" />

        <div class="mx-3 border-b border-sidebar-border shrink-0" />

        <!-- Area menu (2 link hardcode sementara untuk cek tampilan) -->
        <nav class="flex-1 px-2.5 py-2.5 space-y-1 overflow-y-auto">
            <a
                href="/admin"
                :class="[
                    'flex items-center h-9 px-2.5 rounded-md text-sm transition-colors duration-200',
                    props.open ? 'gap-3 justify-start' : 'gap-0 justify-center',
                    currentPath === '/admin'
                        ? 'bg-sidebar-accent text-sidebar-accent-foreground font-medium'
                        : 'text-muted-foreground hover:bg-sidebar-accent/60 hover:text-sidebar-foreground',
                ]"
            >
                <LayoutDashboard class="w-4 h-4 shrink-0" />
                <span
                    :class="[
                        'whitespace-nowrap transition-all duration-200 overflow-hidden',
                        props.open
                            ? 'max-w-37.5 opacity-100'
                            : 'max-w-0 opacity-0',
                    ]"
                >
                    Dashboard
                </span>
            </a>

            <a
                href="/admin/users"
                :class="[
                    'flex items-center h-9 px-2.5 rounded-md text-sm transition-colors duration-200',
                    props.open ? 'gap-3 justify-start' : 'gap-0 justify-center',
                    currentPath === '/admin/users'
                        ? 'bg-sidebar-accent text-sidebar-accent-foreground font-medium'
                        : 'text-muted-foreground hover:bg-sidebar-accent/60 hover:text-sidebar-foreground',
                ]"
            >
                <Users class="w-4 h-4 shrink-0" />
                <span
                    :class="[
                        'whitespace-nowrap transition-all duration-200 overflow-hidden',
                        props.open
                            ? 'max-w-37.5 opacity-100'
                            : 'max-w-0 opacity-0',
                    ]"
                >
                    Pengguna
                </span>
            </a>
        </nav>

        <div class="p-2.5 border-t border-sidebar-border shrink-0">
            <button
                type="button"
                :class="[
                    'flex items-center w-full h-9 px-2.5 rounded-md text-sm text-muted-foreground hover:bg-destructive/15 hover:text-destructive transition-colors duration-200',
                    props.open ? 'gap-3 justify-start' : 'gap-0 justify-center',
                ]"
                @click="emit('logout')"
            >
                <LogOut class="w-4 h-4 shrink-0" />
                <span
                    :class="[
                        'whitespace-nowrap transition-all duration-200 overflow-hidden',
                        props.open
                            ? 'max-w-37.5 opacity-100'
                            : 'max-w-0 opacity-0',
                    ]"
                >
                    Keluar
                </span>
            </button>
        </div>
    </aside>
</template>
