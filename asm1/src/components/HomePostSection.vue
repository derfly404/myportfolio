<script setup>
import { ref, onMounted } from 'vue';
import axios from 'axios';

const featuredPosts = ref([]);

onMounted(async () => {
  try {
    const res = await axios.get('http://localhost:3000/api/blogs');
    featuredPosts.value = res.data.slice(0, 3).map(b => ({
      id: b._id, title: b.title, excerpt: b.summary, image: b.image || '/images/default-blog.png'
    }));
  } catch (e) { console.error(e); }
});
</script>

<template>
  <section class="posts-section py-5 bg-light">
    <div class="container">
      <h2 class="section-title text-center mb-5">Bài viết nổi bật</h2>
      <div class="row">
        <div class="col-md-4 mb-4" v-for="post in featuredPosts" :key="post.id">
          <div class="card h-100 shadow-sm">
            <img :src="post.image" class="card-img-top" :alt="post.title" style="height: 200px; object-fit: cover;">
            <div class="card-body">
              <h5 class="card-title">{{ post.title }}</h5>
              <p class="card-text text-truncate">{{ post.excerpt }}</p>
              <router-link :to="`/blog/${post.id}`" class="btn btn-primary">Đọc thêm</router-link>
            </div>
          </div>
        </div>
      </div>
      <div class="text-center mt-4">
        <router-link to="/blog" class="btn btn-outline-primary btn-lg">Xem tất cả bài viết</router-link>
      </div>
    </div>
  </section>
</template>

<style scoped>
.section-title { position: relative; padding-bottom: 15px; display: inline-block; left: 50%; transform: translateX(-50%); }
.section-title::after { content: ''; position: absolute; bottom: 0; left: 50%; transform: translateX(-50%); width: 60px; height: 3px; background: var(--bs-primary); }
.card { transition: transform 0.3s ease, box-shadow 0.3s ease; border: none; }
.card:hover { transform: translateY(-5px); box-shadow: 0 5px 20px rgba(0,0,0,0.15) !important; }
</style>