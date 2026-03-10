<script setup>
import { defineProps } from "vue";
const props = defineProps({
  title: {
    type: String,
    default: "Find Your Dream Developer Job",
  },
  subtitle: {
    type: String,
    default:
      "Explore thousands of real tech jobs from top companies around the world",
  },
});
</script>

<template>
  <section class="bg-green-700 py-20 mb-4">
    <div
      class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center"
    >
      <div class="text-center">
        <h1 class="text-4xl font-extrabold text-white sm:text-5xl md:text-6xl">
          {{ title }}
        </h1>
        <p class="my-4 text-xl text-white">
          {{ subtitle }}
        </p>
      </div>
    </div>
  </section>
</template>
