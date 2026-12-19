<template>
    <div class="public">
        <div class="public-title">
            PRIVATE
        </div>

        <router-view/>
    </div>
</template>

<script>
export default {};
</script>

<style scoped>
.public {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    height: 100%;
}

.public-title {
    font-size: 2rem;
    font-weight: 600;
}
</style>
