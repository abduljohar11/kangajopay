<script setup lang="ts">
import { computed, ref } from "vue";
import { usePage } from "@inertiajs/vue3";
import type { SharedProps } from "@/types/share";
import Sidebar, { type SidebarMenuItem } from "./AdminSidebarLayout.vue";
import Header from "./AdminHeaderLayout.vue";
import Footer from "./AdminFooterLayout.vue";

const page = usePage<SharedProps>();

// 1. State utama di layout
const isSidebarOpen = ref(page.props.sidebarOpen ?? true);
const adminName = computed(() => page.props.auth?.user?.name ?? "Admin");
const appName = computed(() => page.props.name ?? "");
const year = computed(() => page.props.year ?? new Date().getFullYear());
const poweredBy = computed(() => page.props.poweredBy ?? "");

// 2. Daftar menu kosong — tinggal kamu isi
const menuItems: SidebarMenuItem[] = [];

// 3. Handler event dari komponen anak
function handleToggleSidebar() {
    isSidebarOpen.value = !isSidebarOpen.value;
}

function handleLogout() {
    // logika keluar / redirect ke halaman login
}
</script>

<template>
    <!-- Tambahkan kelas `dark` jika layout admin ingin selalu gelap; hapus jika mengikuti theme switcher -->
    <div class="flex min-h-screen bg-background text-foreground">
        <!-- Data turun ke Sidebar, event logout naik ke index -->
        <Sidebar
            :open="isSidebarOpen"
            :items="menuItems"
            :app-name="appName"
            @logout="handleLogout"
        />

        <!-- Kolom kanan: Header + Konten Halaman + Footer -->
        <div class="flex flex-col flex-1 min-w-0">
            <Header
                :admin-name="adminName"
                @toggle-sidebar="handleToggleSidebar"
            />

            <main class="flex-1 p-4">
                <slot />
            </main>

            <Footer :app-name="appName" :year="year" :powered-by="poweredBy" />
        </div>
    </div>
</template>
