<script setup>
import { ref, onMounted } from 'vue';
import axios from 'axios';

const hardSkills = ref([]);
const softSkills = ref([]);
const tools = ref(['Git/GitHub', 'Figma', 'Postman', 'VS Code']);

onMounted(async () => {
  try {
    const res = await axios.get('http://localhost:3000/api/skills');
    const all = res.data;
    
    // Lọc Hard Skills (Frontend, Backend, Tools...)
    hardSkills.value = all
        .filter(s => s.category !== 'soft' && s.category !== 'other')
        .map(s => ({ name: s.name, percentage: s.rate }));

    // Lọc Soft Skills
    softSkills.value = all
        .filter(s => s.category === 'soft' || s.category === 'other')
        .map(s => ({ name: s.name, percentage: s.rate }));
  } catch (e) { console.error(e); }
});
</script>

<template>
  <section class="technical-skills py-5">
    <div class="container">
      <h2 class="section-title text-center mb-5">Kỹ năng kỹ thuật</h2>
      <div class="row">
        <div class="col-lg-6 mb-5">
          <h4 class="mb-4 text-center"><i class="fas fa-code text-primary me-2"></i>Kỹ năng cứng</h4>
          <div class="skill-category shadow-sm">
            <div v-if="hardSkills.length === 0" class="text-center text-muted py-3">Đang tải...</div>
            <div class="skill-item mb-4" v-for="(s, i) in hardSkills" :key="i">
              <div class="d-flex justify-content-between mb-1">
                <span class="fw-bold">{{ s.name }}</span><span class="text-primary">{{ s.percentage }}%</span>
              </div>
              <div class="progress" style="height: 10px;">
                <div class="progress-bar bg-primary" :style="`width: ${s.percentage}%`"></div>
              </div>
            </div>
          </div>
        </div>

        <div class="col-lg-6 mb-5">
          <h4 class="mb-4 text-center"><i class="fas fa-users text-success me-2"></i>Kỹ năng mềm</h4>
          <div class="skill-category shadow-sm">
            <div v-if="softSkills.length === 0" class="text-center text-muted py-3">Đang tải...</div>
            <div class="skill-item mb-4" v-for="(s, i) in softSkills" :key="i">
              <div class="d-flex justify-content-between mb-1">
                <span class="fw-bold">{{ s.name }}</span><span class="text-success">{{ s.percentage }}%</span>
              </div>
              <div class="progress" style="height: 10px;">
                <div class="progress-bar bg-success" :style="`width: ${s.percentage}%`"></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="row">
        <div class="col-12">
          <h4 class="mb-4 text-center"><i class="fas fa-tools text-info me-2"></i>Công cụ & Khác</h4>
          <div class="tools-grid text-center">
            <span class="tool-badge" v-for="tool in tools" :key="tool">{{ tool }}</span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.skill-category { background: white; padding: 2rem; border-radius: 10px; box-shadow: 0 2px 15px rgba(0,0,0,0.1); transition: 0.3s; border: 1px solid rgba(0,0,0,0.05); }
.skill-category:hover { transform: translateY(-5px); box-shadow: 0 10px 30px rgba(0,0,0,0.15) !important; border-color: var(--bs-primary); }
.progress { border-radius: 10px; overflow: hidden; background: #e9ecef; }
.progress-bar { border-radius: 10px; transition: width 1.5s ease-in-out; position: relative; overflow: hidden; }
.progress-bar::after { content: ''; position: absolute; top: 0; left: 0; width: 100%; height: 100%; background: linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent); animation: skillLoading 2s infinite; }
.tool-badge { display: inline-block; background: #f8f9fa; border: 1px solid #dee2e6; padding: 0.5rem 1rem; margin: 0.5rem; border-radius: 20px; font-weight: 500; transition: all 0.3s ease; position: relative; overflow: hidden; z-index: 1; }
.tool-badge:hover { background: var(--bs-primary) !important; color: white !important; transform: translateY(-3px) scale(1.05); box-shadow: 0 5px 15px rgba(0,0,0,0.2); }
@keyframes skillLoading { 0% { transform: translateX(-100%); } 100% { transform: translateX(100%); } }
@media (max-width: 768px) { .tools-grid { display: grid !important; grid-template-columns: repeat(2, 1fr) !important; gap: 0.5rem !important; } }
</style>