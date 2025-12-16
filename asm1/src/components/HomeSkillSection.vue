<script setup>
import { ref, onMounted } from 'vue';
import axios from 'axios';

const hardSkills = ref([]);
const softSkills = ref([]);

onMounted(async () => {
  try {
    const res = await axios.get('http://localhost:3000/api/skills');
    hardSkills.value = res.data.filter(s => s.category !== 'soft' && s.category !== 'other').map(s => ({ name: s.name, percentage: s.rate }));
    softSkills.value = res.data.filter(s => s.category === 'soft' || s.category === 'other').map(s => ({ name: s.name, percentage: s.rate }));
  } catch (e) { console.error(e); }
});
</script>

<template>
  <section class="skills-section py-5">
    <div class="container">
      <h2 class="section-title text-center mb-5">Kỹ năng</h2>
      <div class="row">
        <div class="col-md-6 mb-4">
          <h4 class="mb-4 text-primary"><i class="fas fa-code me-2"></i>Kỹ năng cứng</h4>
          <div v-if="hardSkills.length === 0" class="text-muted">Chưa cập nhật kỹ năng cứng.</div>
          <div class="skill-item mb-3" v-for="(skill, index) in hardSkills" :key="index">
            <div class="d-flex justify-content-between mb-1"><span>{{ skill.name }}</span><span>{{ skill.percentage }}%</span></div>
            <div class="progress"><div class="progress-bar" role="progressbar" :style="`width: ${skill.percentage}%`"></div></div>
          </div>
        </div>
        <div class="col-md-6 mb-4">
          <h4 class="mb-4 text-success"><i class="fas fa-users me-2"></i>Kỹ năng mềm</h4>
          <div v-if="softSkills.length === 0" class="text-muted">Chưa cập nhật kỹ năng mềm.</div>
          <div class="skill-item mb-3" v-for="(skill, index) in softSkills" :key="index">
            <div class="d-flex justify-content-between mb-1"><span>{{ skill.name }}</span><span>{{ skill.percentage }}%</span></div>
            <div class="progress"><div class="progress-bar bg-success" role="progressbar" :style="`width: ${skill.percentage}%`"></div></div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.section-title { position: relative; padding-bottom: 15px; display: inline-block; left: 50%; transform: translateX(-50%); }
.section-title::after { content: ''; position: absolute; bottom: 0; left: 50%; transform: translateX(-50%); width: 60px; height: 3px; background: var(--bs-primary); }
.skill-item .progress { border-radius: 10px; overflow: hidden; height: 8px; background: #e9ecef; }
.skill-item .progress-bar { border-radius: 10px; transition: width 1.5s ease-in-out; position: relative; overflow: hidden; }
.skill-item .progress-bar::after { content: ''; position: absolute; top: 0; left: 0; width: 100%; height: 100%; background: linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent); animation: skillLoading 2s infinite; }
@keyframes skillLoading { 0% { transform: translateX(-100%); } 100% { transform: translateX(100%); } }
</style>