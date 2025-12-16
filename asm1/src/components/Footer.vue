<template>
  <footer class="footer bg-dark text-white py-5">
    <div class="container">
      <div class="row">
        <div class="col-md-4 mb-4">
          <h5>MyPortfolio</h5>
          <p>Nơi thể hiện đam mê công nghệ và chia sẻ kiến thức lập trình.</p>
          <div class="social-links">
            <a href="#" class="text-white me-3"><i class="fab fa-facebook fa-lg"></i></a>
            <a href="#" class="text-white me-3"><i class="fab fa-twitter fa-lg"></i></a>
            <a href="#" class="text-white me-3"><i class="fab fa-linkedin fa-lg"></i></a>
            <a href="#" class="text-white me-3"><i class="fab fa-github fa-lg"></i></a>
          </div>
        </div>
        <div class="col-md-4 mb-4">
          <h5>Liên kết nhanh</h5>
          <ul class="list-unstyled">
            <li><router-link to="/" class="text-white-50">Trang chủ</router-link></li>
            <li><router-link to="/about" class="text-white-50">Thông tin</router-link></li>
            <li><router-link to="/skills" class="text-white-50">Kỹ năng</router-link></li>
            <li><router-link to="/blog" class="text-white-50">Bài viết</router-link></li>
            <li><router-link to="/contact" class="text-white-50">Liên hệ</router-link></li>
          </ul>
        </div>
        <div class="col-md-4 mb-4">
          <h5>Liên hệ</h5>
          <ul class="list-unstyled">
            <li><i class="fas fa-envelope me-2"></i> thangduongquyet549@gmail.com</li>
            <li><i class="fas fa-phone me-2"></i> +84 949713958</li>
            <li><i class="fas fa-map-marker-alt me-2"></i> Đà Nẵng, Việt Nam</li>
          </ul>
        </div>
      </div>
      <hr class="my-4">
      <div class="text-center">
        <p>&copy; 2025 MyPortfolio.</p>
      </div>
    </div>
  </footer>
</template>

<script>
export default {
  name: 'Footer'
}
</script>

<style scoped>
.social-links a {
  transition: color 0.3s ease;
}

.social-links a:hover {
  color: var(--bs-primary) !important;
}
</style>