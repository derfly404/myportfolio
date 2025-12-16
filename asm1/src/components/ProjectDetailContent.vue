<script setup>
import { ref, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import axios from 'axios';
const project = ref(null);
const route = useRoute();
onMounted(async () => {
  try { const res = await axios.get(`http://localhost:3000/api/projects/${route.params.id}`); project.value = res.data; } catch {}
});
</script>

<template>
  <div class="container py-5" v-if="project">
    <div class="row">
      <div class="col-md-7"><img :src="project.image" class="img-fluid rounded shadow w-100"></div>
      <div class="col-md-5">
        <h2 class="text-primary fw-bold">{{ project.name }}</h2>
        <div class="mb-3"><span class="badge bg-secondary me-1">{{ project.technologies }}</span></div>
        <p class="lead">{{ project.description }}</p>
        <hr>
        <p><strong>Team:</strong> {{ project.teamSize }} người</p>
        <div class="mt-4"><a v-if="project.demo" :href="project.demo" target="_blank" class="btn btn-success me-2">Live Demo</a><a v-if="project.github" :href="project.github" target="_blank" class="btn btn-dark me-2">Github</a><router-link to="/skills" class="btn btn-outline-dark">Quay lại</router-link></div>
      </div>
    </div>
  </div>
  <div v-else class="text-center py-5">Đang tải...</div>
</template>