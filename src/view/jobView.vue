<script setup>
import { reactive, onMounted } from "vue";
import { RouterLink, useRoute, useRouter } from "vue-router";
import { useToast } from "vue-toastification";
import axios from "axios";

import BackButton from "../components/BackButton.vue";

const route = useRoute();
const router = useRouter();
const toast = useToast();

const jobId = route.params.id;

const state = reactive({
  job: null,
  isLoading: true,
});

onMounted(async () => {
  try {
    const response = await axios.get(`/api/jobs/${jobId}`);
    state.job = response.data;

    if (route.query.success) {
      toast.success(route.query.success);
    }
  } catch (error) {
    toast.error("Error Fetching Job");
    console.error("Error fetching job", error);
  } finally {
    state.isLoading = false;
  }
});

const deleteJob = async () => {
  const confirmDelete = confirm("Are you sure you want to delete this job?");
  if (!confirmDelete) return;

  try {
    await axios.delete(`/api/jobs/${jobId}`);

    router.push({
      path: "/jobs",
      query: { success: "Job Deleted Successfully" },
    });
  } catch (error) {
    toast.error("Error Deleting Job");
    console.error("Error deleting job", error);
  }
};
</script>

<template>
  <BackButton />
  <section v-if="!state.isLoading" class="bg-green-50 min-h-screen">
    <div class="container m-auto py-10 px-6">
      <div class="grid grid-cols-1 lg:grid-cols-3 w-full gap-6">
        <main class="lg:col-span-2">
          <div
            class="bg-white p-6 rounded-lg shadow-md text-center md:text-left"
          >
            <div class="text-gray-500 mb-4">{{ state.job.type }}</div>
            <h1 class="text-3xl font-bold mb-4">{{ state.job.title }}</h1>
            <div
              class="text-gray-500 mb-4 flex align-middle justify-center md:justify-start"
            >
              <i class="pi pi-map-marker text-xl text-orange-700 mr-2"></i>
              <p class="text-orange-700">{{ state.job.location }}</p>
            </div>
          </div>

          <div class="bg-white p-6 rounded-lg shadow-md mt-6">
            <h3 class="text-green-800 text-lg font-bold mb-6">
              Job Description
            </h3>
            <p class="mb-4">{{ state.job.description }}</p>
            <h3 class="text-green-800 text-lg font-bold mb-2">Salary</h3>
            <p class="mb-4">{{ state.job.salary }} / Year</p>
          </div>
        </main>

        <aside>
          <div class="bg-white p-6 rounded-lg shadow-md">
            <h3 class="text-xl font-bold mb-6">Company Info</h3>
            <h2 class="text-2xl font-semibold">
              {{ state.job.company?.name }}
            </h2>
            <p class="my-4 text-gray-700">
              {{ state.job.company?.description }}
            </p>
            <hr class="my-4" />
            <h3 class="text-lg">Contact Email:</h3>
            <p class="my-2 bg-green-100 p-2 font-bold break-words">
              {{ state.job.company?.contactEmail }}
            </p>
            <h3 class="text-lg">Contact Phone:</h3>
            <p class="my-2 bg-green-100 p-2 font-bold">
              {{ state.job.company?.contactPhone }}
            </p>
          </div>

          <div class="bg-white p-6 rounded-lg shadow-md mt-6">
            <h3 class="text-xl font-bold mb-6">Manage Job</h3>
            <RouterLink
              :to="`/jobs/edit/${state.job.id}`"
              class="bg-green-500 hover:bg-green-600 text-white text-center font-bold py-2 px-4 rounded-full w-full focus:outline-none focus:shadow-outline mt-4 block"
            >
              Edit Job
            </RouterLink>
            <button
              @click="deleteJob"
              class="bg-red-500 hover:bg-red-600 text-white text-center font-bold py-2 px-4 rounded-full w-full focus:outline-none focus:shadow-outline mt-4 block"
            >
              Delete Job
            </button>
          </div>
        </aside>
      </div>
    </div>
  </section>

  <div v-else class="flex justify-center items-center min-h-screen">
    <div
      class="animate-spin rounded-full h-16 w-16 border-4 border-green-500 border-t-transparent"
    ></div>
  </div>
</template>
