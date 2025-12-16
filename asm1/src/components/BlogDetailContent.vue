<script setup>
import { ref, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import axios from 'axios';

const route = useRoute();
const blog = ref(null);

onMounted(async () => {
  try {
    const res = await axios.get(`http://localhost:3000/api/blogs/${route.params.id}`);
    blog.value = res.data;
  } catch (error) { console.error(error); }
});
</script>

<template>
  <div class="blog-detail-content">
    <div class="container mt-5 mb-5" v-if="blog">
      <div class="col-md-10 col-lg-8 mx-auto">
        <div class="blog-image" v-if="blog.image">
          <img :src="blog.image" :alt="blog.title">
        </div>

        <h1 class="blog-title">{{ blog.title }}</h1>
        <div class="blog-summary">{{ blog.summary }}</div>
        <hr class="blog-divider">

        <div class="content-wrapper">
          <div class="blog-content">
            <p style="white-space: pre-line;">{{ blog.content }}</p>
          </div>
          
          <div class="mt-4 border-top pt-3" v-if="blog.tags && blog.tags.length">
             <i class="fas fa-tags text-muted me-2"></i>
             <span v-for="t in blog.tags" :key="t" class="badge bg-light text-dark border me-1">#{{t}}</span>
          </div>

          <div class="mt-5 text-center">
            <router-link to="/blog" class="blog-back-btn">
              <i class="fas fa-arrow me-2"></i> Quay lại danh sách
            </router-link>
          </div>
        </div>
      </div>
    </div>
    <div v-else class="text-center py-5"><div class="spinner-border text-primary"></div></div>
  </div>
</template>

<style scoped>
.blog-image { position: relative; overflow: hidden; border-radius: 16px; box-shadow: 0 10px 30px rgba(0,0,0,0.1); margin-bottom: 2.5rem; height: 450px; }
.blog-image img { width: 100%; height: auto; object-fit: cover; transition: transform 0.7s ease; }
.blog-image:hover img { transform: scale(1.03); }
.blog-title { font-size: 2.5rem; font-weight: 800; margin-bottom: 1.5rem; color: #2c3e50; position: relative; padding-bottom: 1.5rem; }
.blog-title::after { content: ''; position: absolute; bottom: 0; left: 0; width: 100px; height: 4px; background: linear-gradient(90deg, var(--bs-primary), var(--bs-info)); }
.blog-summary { font-size: 1.25rem; padding: 1.5rem; background: #f8fafc; border-radius: 12px; border-left: 4px solid var(--bs-primary); margin-bottom: 2.5rem; }
.blog-back-btn { display: inline-flex; align-items: center; gap: 0.75rem; padding: 0.875rem 2rem; font-weight: 600; border: 2px solid var(--bs-primary); border-radius: 10px; text-decoration: none; color: var(--bs-primary); transition: 0.3s; }
.blog-back-btn:hover { background: var(--bs-primary); color: white; }
</style>