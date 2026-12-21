<template>
    <div>
        <h2 class="title">
            {{ l10n("Dashboard") }}
        </h2>

        <div class="files">
            <ButtonComponent v-for="file of files" :key="file.name" icon="fa-solid fa-file" :label="file.name" severity="secondary" @click="openFile(file)"/>
        </div>

        <ButtonComponent icon="fa-solid fa-file" label="Mask UI" @click="mask"/>
    </div>
</template>

<script>
import ButtonComponent from "primevue/button";

// XXX demo data
const FILES = [
    {
        "name": "readme.txt",
        "content": "Hello!\nThis is a demo file.",
    },
    {
        "name": "notes.txt",
        "content": "Some notes.",
    },
];

export default {
    "components": { ButtonComponent },
    "inject": [ "openFile" ],

    data () {
        return {
            "files": FILES,
        };
    },

    "methods": {
        mask () {
            this.$app.mask();

            setTimeout( () => this.$app.unmask(), 5000 );
        },
    },
};
</script>

<style scoped>
.title {
    margin: 0 0 1rem;
    font-size: 1.5rem;
    font-weight: 600;
}

.files {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
}
</style>
