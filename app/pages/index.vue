<script setup lang="ts">
const { cars, loading, error, hasData, fetchCars } = useCars()
</script>

<template>
    <div style="padding: 20px">
        <h1>Cars</h1>

        <div v-if="loading">
            Loading...
        </div>

        <div v-else-if="error">
            <p>{{ error.message }}</p>
            <button @click="fetchCars">Retry</button>
        </div>

        <div v-else-if="!hasData">
            No cars available.
        </div>

        <div v-else>
            <div v-for="car in cars" :key="car.id">
                {{ car.name }}
            </div>
        </div>
    </div>
</template>