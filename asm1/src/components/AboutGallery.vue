<script setup>
import { ref } from 'vue';
import { Modal } from 'bootstrap';

const images = ref([
  { src: '/images/account.png' }, { src: '/images/electronicsshop.png' }, { src: '/images/susanshop.png' },
  { src: '/images/avt.jpg' }, { src: '/images/duan.png' }, { src: '/images/avt2.jpg' }
]);
const selectedImg = ref('');

const openModal = (src) => {
  selectedImg.value = src;
  new Modal(document.getElementById('imgModal')).show();
};
</script>

<template>
  <section class="gallery-section py-5 bg-light">
    <div class="container">
      <h2 class="text-center mb-5 border-bottom pb-3 d-inline-block position-relative start-50 translate-middle-x">Thư viện ảnh</h2>
      <div class="row">
        <div class="col-md-4 mb-4" v-for="(img, i) in images" :key="i">
          <div class="gallery-item position-relative overflow-hidden rounded shadow" @click="openModal(img.src)">
            <img :src="img.src" class="img-fluid w-100" style="height:250px; object-fit:cover;">
            <div class="overlay position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center bg-dark bg-opacity-50 opacity-0 hover-show">
              <i class="fas fa-expand text-white fa-2x"></i>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="modal fade" id="imgModal" tabindex="-1"><div class="modal-dialog modal-lg"><div class="modal-content"><div class="modal-body p-0"><img :src="selectedImg" class="w-100"></div></div></div></div>
  </section>
</template>

<style scoped>
.hover-show:hover { opacity: 1 !important; transition: 0.3s; cursor: pointer; }
.gallery-item img { transition: 0.5s; }
.gallery-item:hover img { transform: scale(1.1); }
</style>