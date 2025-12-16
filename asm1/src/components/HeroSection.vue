<template>
  <section class="hero-section py-5 bg-primary text-white">
    <div class="container">
      <div class="row align-items-center">
        <div class="col-md-4 text-center">
          <img src="/images/avt.jpg" alt="Avatar" class="hero-avatar rounded-circle img-fluid mb-4"> 
        </div>
        <div class="col-md-8">
          <h1 class="display-4 fw-bold">Dương Quyết Thắng</h1>
          <p class="lead">Backend Developer</p>
          <p class="mb-4">Với 2 năm kinh nghiệm trong phát triển web và ứng dụng di động. Đam mê tạo ra những sản phẩm công nghệ sáng tạo và hiệu quả.</p>
          <div class="hero-buttons">
            <router-link to="/contact" class="btn btn-light btn-lg me-3">Liên hệ ngay</router-link>
            <router-link to="/about" class="btn btn-outline-light btn-lg">Tìm hiểu thêm</router-link>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero-section { background: linear-gradient(135deg, var(--bs-primary), #0056b3); position: relative; overflow: hidden; }
.hero-section::before { content: ''; position: absolute; top: 0; left: 0; width: 100%; height: 100%; background: linear-gradient(45deg, transparent 30%, rgba(255,255,255,0.1) 50%, transparent 70%); animation: shimmer 3s infinite linear; }
.hero-avatar { border: 5px solid rgba(255,255,255,0.3); box-shadow: 0 10px 30px rgba(0,0,0,0.3); transition: all 0.5s ease; animation: float 3s ease-in-out infinite; position: relative; z-index: 1; height: 300px; object-fit: cover; }
.hero-avatar:hover { transform: rotate(5deg) scale(1.05); border-color: rgba(255,255,255,0.5); animation-play-state: paused; }
.hero-avatar::after { content: ''; position: absolute; top: -10px; left: -10px; right: -10px; bottom: -10px; border: 2px solid rgba(255,255,255,0.2); border-radius: 50%; animation: pulse 2s infinite; z-index: -1; }
.hero-buttons .btn { transition: all 0.3s ease; position: relative; overflow: hidden; font-weight: 600; }
.hero-buttons .btn:hover { transform: translateY(-3px); box-shadow: 0 10px 25px rgba(0,0,0,0.2); }
@keyframes float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-10px); } }
@keyframes shimmer { 0% { transform: translateX(-100%); } 100% { transform: translateX(100%); } }
@keyframes pulse { 0%, 100% { transform: scale(1); opacity: 0.5; } 50% { transform: scale(1.1); opacity: 0.8; } }
</style>