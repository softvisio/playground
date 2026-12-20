<template>
    <div class="private">
        <aside class="sidebar">
            <div class="sidebar-title">
                PRIVATE
            </div>

            <nav class="sidebar-nav">
                <router-link class="nav-link" to="/dashboard">
                    <i class="fa-solid fa-chart-line"/>

                    <span>{{ l10n("Dashboard") }}</span>
                </router-link>

                <router-link class="nav-link" to="/settings">
                    <i class="fa-solid fa-gear"/>

                    <span>{{ l10n("Settings") }}</span>
                </router-link>
            </nav>
        </aside>

        <main class="content">
            <router-view/>
        </main>

        <Drawer v-model:visible="fileVisible" class="file-drawer" :header="file?.name" position="right">
            <pre class="file-content">{{ file?.content }}</pre>
        </Drawer>
    </div>
</template>

<script>
import Drawer from "primevue/drawer";

export default {
    "components": { Drawer },

    provide () {
        return {
            "openFile": file => this.openFile( file ),
        };
    },

    data () {
        return {
            "file": null,
            "fileVisible": false,
        };
    },

    "methods": {

        // file is { name, content }
        openFile ( file ) {
            this.file = file;
            this.fileVisible = true;
        },
    },
};
</script>

<style scoped>
.private {
    position: absolute;
    inset: 0;
    display: flex;
}

.sidebar {
    display: flex;
    flex: none;
    flex-direction: column;
    width: 16rem;
    color: var(--p-text-color);
    background: var(--p-content-background);
    border-right: 1px solid var(--p-content-border-color);
}

.sidebar-title {
    padding: 1.25rem 1rem;
    font-size: 1.25rem;
    font-weight: 600;
}

.sidebar-nav {
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
    padding: 0.5rem;
}

.nav-link {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    padding: 0.75rem 1rem;
    color: inherit;
    text-decoration: none;
    border-radius: var(--p-content-border-radius);
}

.nav-link i {
    width: 1.25rem;
    text-align: center;
}

.nav-link:hover {
    background: var(--p-content-hover-background);
}

.nav-link.router-link-active {
    color: var(--p-highlight-color);
    background: var(--p-highlight-background);
}

.content {
    flex: 1;
    min-width: 0;
    padding: 1.5rem;
    overflow: auto;
}

.file-content {
    margin: 0;
    font-family: monospace;
    white-space: pre-wrap;
    word-break: break-word;
}
</style>
