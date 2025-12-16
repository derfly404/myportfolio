<script setup>
defineProps({
  title: { type: String, default: 'Tiêu đề trang' },
  desc: { type: String, default: '' },
  bgClass: { type: String, default: 'bg-primary' } // bg-primary, bg-success, bg-warning...
});
</script>

<template>
  <section class="page-header py-5 text-white" :class="bgClass">
    <div class="container">
      <div class="row">
        <div class="col-12 text-center">
          <h1 class="display-4 fw-bold">{{ title }}</h1>
          <p class="lead" :class="{'text-dark': bgClass.includes('warning')}">{{ desc }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.page-header { position: relative; overflow: hidden; }
/* Tạo hiệu ứng lấp lánh nhẹ */
.page-header::before { 
    content: ''; position: absolute; top: 0; left: 0; width: 100%; height: 100%; 
    background: linear-gradient(45deg, transparent 30%, rgba(255,255,255,0.1) 50%, transparent 70%); 
    animation: shimmer 3s infinite linear; 
}
@keyframes shimmer { 0% { transform: translateX(-100%); } 100% { transform: translateX(100%); } }
</style>