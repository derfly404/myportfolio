<script setup>
import { ref } from 'vue';
const education = ref([
  { icon: 'fas fa-graduation-cap fa-2x text-primary', title: 'Cao đẳng FPT Polytechnic', period: '2024 - 2026', description: 'Lập Trình web fullstack', badgeColor: 'bg-primary', badgeText: 'Tốt nghiệp loại Giỏi' },
  { icon: 'fas fa-certificate fa-2x text-primary', title: 'Chứng chỉ PHP1', period: '2025', description: 'Chứng chỉ môn PHP1.', badgeColor: 'bg-success', badgeText: 'Đã xác thực' }
]);
</script>

<template>
  <section class="education-section py-5">
    <div class="container">
      <h2 class="section-title text-center mb-5">Học vấn</h2>
      <div class="row">
        <div class="col-md-6 mb-4" v-for="(edu, index) in education" :key="index">
          <div class="card h-100 shadow-sm">
            <div class="card-body">
              <div class="d-flex align-items-center mb-3">
                <div class="education-icon me-3"><i :class="edu.icon"></i></div>
                <div><h5 class="card-title mb-1">{{ edu.title }}</h5><p class="text-muted mb-0">{{ edu.period }}</p></div>
              </div>
              <p class="card-text">{{ edu.description }}</p>
              <span :class="`badge ${edu.badgeColor}`">{{ edu.badgeText }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.section-title { position: relative; padding-bottom: 15px; }
.section-title::after { content: ''; position: absolute; bottom: 0; left: 50%; transform: translateX(-50%); width: 60px; height: 3px; background: var(--bs-primary); }
.card { transition: transform 0.3s ease, box-shadow 0.3s ease; border: none; border: 1px solid rgba(0,0,0,0.05); }
.card:hover { transform: translateY(-10px); box-shadow: 0 15px 35px rgba(0,0,0,0.15) !important; border-color: var(--bs-primary); }
.education-icon i { transition: all 0.3s ease; }
.card:hover .education-icon i { transform: scale(1.2) rotate(10deg); }
</style>