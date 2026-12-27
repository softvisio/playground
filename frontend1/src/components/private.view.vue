<template>
    <SidebarLayout class="absolute! inset-0 overflow-hidden">
        <Sidebar id="private-sidebar" v-model:open="open">
            <SidebarSpacer/>
            <SidebarAside>
                <SidebarPanel>
                    <SidebarHeader v-if="open">
                        <span class="px-2 text-xl font-semibold">PRIVATE</span>
                    </SidebarHeader>

                    <SidebarContent>
                        <SidebarGroup>
                            <SidebarGroupContent>
                                <SidebarMenu>
                                    <SidebarMenuItem v-for="item in MENU" :key="item.to">
                                        <SidebarMenuButton :as="RouterLink" :isActive="$route.path.startsWith(item.to)" :to="item.to">
                                            <component :is="item.icon"/>

                                            <span>{{ l10n(item.label) }}</span>
                                        </SidebarMenuButton>
                                    </SidebarMenuItem>
                                </SidebarMenu>
                            </SidebarGroupContent>
                        </SidebarGroup>
                    </SidebarContent>

                    <SidebarFooter>
                        <RouterLink activeClass="font-semibold" :aria-label="$app.user.email" class="profile-link hover:opacity-80" :class="{ 'justify-center': !open }" to="/profile">
                            <Avatar class="shrink-0" :image="$app.user.avatarUrl" shape="circle"/>

                            <span v-if="open" class="min-w-0 truncate text-sm">{{ $app.user.email }}</span>
                        </RouterLink>
                    </SidebarFooter>
                </SidebarPanel>
            </SidebarAside>
        </Sidebar>

        <SidebarMain class="min-w-0">
            <header class="flex items-center p-2">
                <SidebarTrigger aria-label="Toggle sidebar" severity="secondary" target="private-sidebar" :text="true">
                    <SidebarIcon/>
                </SidebarTrigger>
            </header>

            <div class="min-h-0 flex-1 overflow-auto p-6">
                <router-view/>
            </div>
        </SidebarMain>

        <Drawer v-model:visible="fileVisible" class="file-drawer" :header="file?.name" position="right">
            <pre class="m-0 font-mono whitespace-pre-wrap break-words">{{ file?.content }}</pre>
        </Drawer>
    </SidebarLayout>
</template>

<script setup>
import ChartLineIcon from "@primeicons/vue/chart-line";
import CogIcon from "@primeicons/vue/cog";
import SidebarIcon from "@primeicons/vue/sidebar";
import { provide, ref } from "vue";
import { RouterLink } from "vue-router";

const MENU = [
        { "to": "/dashboard", "label": "Dashboard", "icon": ChartLineIcon },
        { "to": "/settings", "label": "Settings", "icon": CogIcon },
    ],
    open = ref( true ),
    file = ref( null ),
    fileVisible = ref( false );

// value is { name, content }
function openFile ( value ) {
    file.value = value;
    fileVisible.value = true;
}

provide( "openFile", openFile );
</script>

<style scoped>
.profile-link {
    display: flex;
    align-items: center;
    gap: 0.5rem;
}
</style>
