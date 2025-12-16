<script setup>
import { ref } from 'vue';
const hobbies = ref([
  { name: 'Lập trình', icon: 'fas fa-code' },
  { name: 'Âm nhạc', icon: 'fas fa-music' },
  { name: 'Du lịch', icon: 'fas fa-plane' }
]);
</script>

<template>
  <section class="personal-info py-5">
    <div class="container">
      <div class="row align-items-center">
        <div class="col-lg-4 text-center mb-5">
          <img src="/images/avt.jpg" alt="Profile" class="img-fluid rounded-circle shadow-lg mb-4" style="height: 300px">
          <h3>Dương Quyết Thắng</h3>
          <p class="text-muted">Backend Developer</p>
          <div class="personal-stats mt-4">
            <div class="row text-center border-top pt-3">
              <div class="col-4"><h5 class="text-primary mb-1">2+</h5><small>Dự án</small></div>
              <div class="col-4"><h5 class="text-primary mb-1">2+</h5><small>Năm KN</small></div>
              <div class="col-4"><h5 class="text-primary mb-1">5+</h5><small>Khách hàng</small></div>
            </div>
          </div>
        </div>
        <div class="col-lg-8">
          <div class="personal-details">
            <h4 class="mb-4">Giới thiệu</h4>
            <p class="mb-4">Xin chào! Tôi là một Backend Developer với niềm đam mê xây dựng các hệ thống mạnh mẽ.</p>
            <div class="row mb-4">
              <div class="col-md-6">
                <ul class="list-unstyled">
                  <li class="mb-2"><strong><i class="fas fa-calendar-alt text-primary me-2"></i>Ngày sinh:</strong> 15/11/2006</li>
                  <li class="mb-2"><strong><i class="fas fa-map-marker-alt text-primary me-2"></i>Địa chỉ:</strong> Đà Nẵng, VN</li>
                  <li class="mb-2"><strong><i class="fas fa-envelope text-primary me-2"></i>Email:</strong> 29duongquyetthang@gmail.com</li>
                </ul>
              </div>
              <div class="col-md-6">
                <ul class="list-unstyled">
                  <li class="mb-2"><strong><i class="fas fa-phone text-primary me-2"></i>SĐT:</strong> 0949 713 958</li>
                  <li class="mb-2"><strong><i class="fas fa-globe text-primary me-2"></i>Web:</strong> susanshop.wuaze.com</li>
                  <li class="mb-2"><strong><i class="fas fa-briefcase text-primary me-2"></i>Trạng thái:</strong> Sẵn sàng</li>
                </ul>
              </div>
            </div>
            <h5 class="mb-3">Sở thích</h5>
            <div class="hobbies mb-4">
              <span class="badge bg-primary me-2 mb-2 p-2" v-for="h in hobbies" :key="h.name"><i :class="h.icon"></i> {{ h.name }}</span>
            </div>
            <div class="bg-light p-4 rounded border-start border-5 border-primary">
              <p class="mb-0 fst-italic">"Code không chỉ là công việc, đó là nghệ thuật."</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>