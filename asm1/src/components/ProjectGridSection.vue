<script setup>
import { ref, onMounted } from 'vue';
import axios from 'axios';

const projects = ref([]);

onMounted(async () => {
  try {
    const res = await axios.get('http://localhost:3000/api/projects');
    projects.value = res.data.map(p => ({
      id: p._id,
      title: p.name,
      description: p.description,
      image: p.image || '/images/default-project.png',
      duration: p.startDate, 
      teamSize: p.teamSize,
      completed: p.endDate || 'Hiện tại',
      technologies: p.technologies ? p.technologies.split(',') : [],
      demoUrl: p.demo,
      githubUrl: p.github
    }));
  } catch (e) { console.error(e); }
});

const getTechColor = (t) => {
  const tech = t.toLowerCase();
  if(tech.includes('vue')||tech.includes('react')) return 'primary';
  if(tech.includes('node')||tech.includes('php')) return 'success';
  return 'info';
};
</script>

<template>
  <section class="projects-section py-5 bg-light">
    <div class="container">
      <h2 class="section-title text-center mb-5">Dự án đã thực hiện</h2>
      <div class="row">
        <div class="col-lg-6 mb-4" v-for="p in projects" :key="p.id">
          <div class="card project-card h-100 shadow-sm">
            <img :src="p.image" class="card-img-top" style="height: 250px; object-fit: cover;">
            <div class="card-body">
              <h5 class="card-title fw-bold">{{ p.title }}</h5>
              <p class="card-text text-truncate">{{ p.description }}</p>
              <div class="project-meta mb-3 bg-light p-2 rounded">
                <div class="row text-center">
                  <div class="col-4"><small class="text-muted">Bắt đầu</small><div class="fw-bold small">{{ p.duration }}</div></div>
                  <div class="col-4"><small class="text-muted">Team</small><div class="fw-bold small">{{ p.teamSize }} người</div></div>
                  <div class="col-4"><small class="text-muted">Kết thúc</small><div class="fw-bold small">{{ p.completed }}</div></div>
                </div>
              </div>
              <div class="tech-stack mb-3">
                <span class="badge me-1 mb-1" v-for="t in p.technologies" :key="t" :class="`bg-${getTechColor(t)}`">{{ t }}</span>
              </div>
              <div class="project-links mt-3">
                <router-link :to="`/project/${p.id}`" class="btn btn-primary btn-sm me-2">Chi Tiết</router-link>
                <a v-if="p.demoUrl" :href="p.demoUrl" target="_blank" class="btn btn-outline-primary btn-sm me-2">Demo</a>
                <a v-if="p.githubUrl" :href="p.githubUrl" target="_blank" class="btn btn-outline-secondary btn-sm">GitHub</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.project-card { transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275); overflow: hidden; }
.project-card:hover { transform: translateY(-10px) scale(1.02); box-shadow: 0 15px 35px rgba(0,0,0,0.15) !important; }
.project-card img { transition: transform 0.5s ease; }
.project-card:hover img { transform: scale(1.05); }
.tech-stack .badge { transition: all 0.3s ease; transform-origin: center; }
.tech-stack .badge:hover { transform: translateY(-2px) scale(1.1); box-shadow: 0 5px 15px rgba(0,0,0,0.1); }
</style>