// implemetnt the vue router
import { createRouter, createWebHistory } from "vue-router";

import HomeView from "../view/HomeView.vue";
import JobsView from "../view/JobsView.vue";
import notFoundView from "../view/notFoundView.vue";
import jobView from "../view/jobView.vue";
import AddJobView from "../view/AddJobView.vue";
import EditJobView from "../view/editJobView.vue";

const router = createRouter({
  history: createWebHistory(import.meta.env.Base_URL),

  routes: [
    {
      path: "/",
      name: "home",
      component: HomeView,
    },
    {
      path: "/jobs",
      name: "jobs",
      component: JobsView,
    },
    {
      path: "/jobs/add",
      name: "addJob",
      component: AddJobView,
    },

    {
      path: "/jobs/:id",
      name: "job",
      component: jobView,
    },
    {
      path: "/jobs/edit/:id",
      name: "edit-job",
      component: EditJobView,
    },
    {
      path: "/:catchAll(.*)",
      name: "not-found",
      component: notFoundView,
    },
  ],
});

export default router;
