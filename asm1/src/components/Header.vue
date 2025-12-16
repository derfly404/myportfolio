<template>
  <header class="header sticky-top">
    <nav class="navbar navbar-expand-lg navbar-dark bg-dark">
      <div class="container">
        <router-link class="navbar-brand" to="/">
          <i class="fas fa-code me-2"></i>
          MyPortfolio
        </router-link>
        
        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span class="navbar-toggler-icon"></span>
        </button>
        
        <div class="collapse navbar-collapse" id="navbarNav">
          <ul class="navbar-nav ms-auto">
            <li class="nav-item">
              <router-link class="nav-link" to="/" :class="{ active: $route.name === 'Home' }">
                Trang chủ
              </router-link>
            </li>
            <li class="nav-item">
              <router-link class="nav-link" to="/about" :class="{ active: $route.name === 'About' }">
                Thông tin
              </router-link>
            </li>
            <li class="nav-item">
              <router-link class="nav-link" to="/skills" :class="{ active: $route.name === 'Skills' }">
                Kỹ năng
              </router-link>
            </li>
            <li class="nav-item">
              <router-link class="nav-link" to="/blog" :class="{ active: $route.name === 'Blog' }">
                Bài viết
              </router-link>
            </li>
            <li class="nav-item">
              <router-link class="nav-link" to="/contact" :class="{ active: $route.name === 'Contact' }">
                Liên hệ
              </router-link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  </header>
</template>

<script>
export default {
  name: 'Header'
}
</script>

<style scoped>
.header {
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
}

.navbar-brand {
  font-weight: bold;
  font-size: 1.5rem;
}
</style>