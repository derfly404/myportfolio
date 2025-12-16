<script setup>
import { ref } from 'vue';
const experiences = ref([
  { period: '2025 - Hiện tại', position: 'Student', company: 'Cao đẳng FPT Polytechnic', responsibilities: ['Phát triển web', 'Trưởng nhóm', 'Triển khai Dự án 1'] },
  { period: '2024 - 2025', position: 'Front-end', company: 'Cao đẳng FPT Polytechnic', responsibilities: ['Phát triển giao diện người dùng với Vue', 'Tối ưu hiệu năng website', 'Collaborate với design team'] }
]);
</script>

<template>
  <section class="experience-section py-5 bg-light">
    <div class="container">
      <h2 class="section-title text-center mb-5">Kinh nghiệm làm việc</h2>
      <div class="timeline">
        <div class="timeline-item" v-for="(exp, index) in experiences" :key="index">
          <div class="timeline-date">{{ exp.period }}</div>
          <div class="timeline-content">
            <h5>{{ exp.position }}</h5>
            <p class="company">{{ exp.company }}</p>
            <ul><li v-for="(res, i) in exp.responsibilities" :key="i">{{ res }}</li></ul>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.section-title { position: relative; padding-bottom: 15px; }
.section-title::after { content: ''; position: absolute; bottom: 0; left: 50%; transform: translateX(-50%); width: 60px; height: 3px; background: var(--bs-primary); }
.timeline { position: relative; max-width: 800px; margin: 0 auto; }
.timeline::before { content: ''; position: absolute; left: 50%; top: 0; bottom: 0; width: 2px; background: linear-gradient(180deg, var(--bs-primary) 0%, transparent 100%); transform: translateX(-50%); animation: lineFlow 3s infinite linear; }
.timeline-item { display: flex; margin-bottom: 40px; position: relative; }
.timeline-item:nth-child(odd) { flex-direction: row-reverse; }
.timeline-date { flex: 1; padding: 20px; text-align: center; font-weight: bold; color: var(--bs-primary); }
.timeline-content { flex: 1; padding: 20px; background: white; border-radius: 8px; box-shadow: 0 2px 10px rgba(0,0,0,0.1); position: relative; transition: all 0.3s ease; }
.timeline-content:hover { transform: translateX(10px); box-shadow: 0 10px 25px rgba(0,0,0,0.15) !important; }
.timeline-content::before { content: ''; position: absolute; top: 20px; width: 20px; height: 20px; background: var(--bs-primary); border-radius: 50%; box-shadow: 0 0 0 5px rgba(0,123,255,0.2); }
.timeline-item:nth-child(odd) .timeline-content::before { right: -40px; }
.timeline-item:nth-child(even) .timeline-content::before { left: -40px; }
@media (max-width: 768px) {
  .timeline::before { left: 20px; }
  .timeline-item { flex-direction: row !important; }
  .timeline-date { flex: 0 0 100px; text-align: left; }
  .timeline-content::before { left: -40px !important; right: auto !important; }
}
@keyframes lineFlow { 0% { background-position: 0 0; } 100% { background-position: 0 50px; } }
</style>