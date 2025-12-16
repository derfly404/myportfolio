<script setup>
import { ref, computed, onMounted } from 'vue';
import axios from 'axios';

// --- LOGIC ---
const posts = ref([]);
const searchQuery = ref('');
const sortBy = ref('newest');
const currentPage = ref(1);
const postsPerPage = 5;

const categories = ref([]);
const tags = ref([]);

const getCategoryColor = (catName) => {
    const map = { 'Vue.js': 'primary', 'React': 'info', 'Node.js': 'success', 'DevOps': 'warning', 'Database': 'secondary' };
    return map[catName] || 'dark';
};

onMounted(async () => {
  try {
    const res = await axios.get('http://localhost:3000/api/blogs');
    
    // Map dữ liệu
    posts.value = res.data.map(b => ({
      id: b._id,
      title: b.title,
      excerpt: b.summary,
      image: b.image || '/images/default-blog.png', // Fallback ảnh
      date: new Date(b.createdAt).toLocaleDateString('vi-VN'),
      rawDate: new Date(b.createdAt), // Để sort
      category: { 
          name: b.category || 'Chưa phân loại', 
          color: getCategoryColor(b.category) 
      },
      tags: b.tags || [],
      comments: 0 
    }));

    // Tự động đếm Category cho Sidebar
    const catMap = {};
    posts.value.forEach(p => {
        const name = p.category.name;
        if(!catMap[name]) catMap[name] = { name: name, color: p.category.color, count: 0 };
        catMap[name].count++;
    });
    categories.value = Object.values(catMap);

    // Tự động lấy Tags unique
    const tagSet = new Set();
    posts.value.forEach(p => {
        p.tags.forEach(t => tagSet.add(t));
    });
    tags.value = Array.from(tagSet);
        
  } catch (e) { console.error(e); }
});

// Computed properties (Lọc & Sắp xếp)
const filteredPosts = computed(() => {
    let filtered = posts.value;

    if (searchQuery.value) {
        const lowerQuery = searchQuery.value.toLowerCase();
        filtered = filtered.filter(post => 
            post.title.toLowerCase().includes(lowerQuery) ||
            post.excerpt.toLowerCase().includes(lowerQuery) ||
            post.category.name.toLowerCase().includes(lowerQuery) ||
            post.tags.some(t => t.toLowerCase().includes(lowerQuery))
        );
    }

    if (sortBy.value === 'newest') {
        filtered.sort((a, b) => b.rawDate - a.rawDate);
    } else if (sortBy.value === 'oldest') {
        filtered.sort((a, b) => a.rawDate - b.rawDate);
    }

    const start = (currentPage.value - 1) * postsPerPage;
    const end = start + postsPerPage;
    return filtered.slice(start, end);
});

const totalPages = computed(() => Math.ceil(posts.value.length / postsPerPage));
const popularPosts = computed(() => [...posts.value].sort((a,b) => b.rawDate - a.rawDate).slice(0, 3)); // Giả lập popular

// Methods
const changePage = (page) => { if (page >= 1 && page <= totalPages.value) currentPage.value = page; };
const filterByCategory = (name) => { searchQuery.value = name; currentPage.value = 1; };
const filterByTag = (tag) => { searchQuery.value = tag; currentPage.value = 1; };
const searchPosts = () => { currentPage.value = 1; };
</script>

<template>
  <section class="blog-section py-5">
    <div class="container">
      <div class="row">
        
        <div class="col-lg-8">
          <div class="blog-filters mb-5">
            <div class="row">
              <div class="col-md-8">
                <div class="input-group">
                  <input type="text" class="form-control" placeholder="Tìm bài viết, thẻ, chuyên mục..." v-model="searchQuery">
                  <button class="btn btn-primary" type="button" @click="searchPosts"><i class="fas fa-search"></i></button>
                </div>
              </div>
              <div class="col-md-4">
                <select class="form-select" v-model="sortBy">
                  <option value="newest">Mới nhất</option>
                  <option value="oldest">Cũ nhất</option>
                </select>
              </div>
            </div>
          </div>

          <div class="blog-posts">
            <div v-if="filteredPosts.length === 0" class="alert alert-warning text-center">Không tìm thấy bài viết nào.</div>

            <article class="blog-post mb-5" v-for="post in filteredPosts" :key="post.id">
              <div class="row">
                <div class="col-md-4">
                  <img :src="post.image" class="img-fluid rounded w-100" style="height: 200px; object-fit: cover;">
                </div>
                <div class="col-md-8">
                  <div class="post-meta mb-2">
                    <span class="text-muted"><i class="far fa-calendar me-1"></i>{{ post.date }}</span>
                    <span class="badge ms-3" :class="`bg-${post.category.color}`">{{ post.category.name }}</span>
                  </div>
                  <h3 class="post-title"><router-link :to="`/blog/${post.id}`" class="text-decoration-none">{{ post.title }}</router-link></h3>
                  <p class="post-excerpt text-muted">{{ post.excerpt }}</p>
                  <div class="post-footer">
                      <router-link :to="`/blog/${post.id}`" class="btn btn-outline-primary btn-sm">Đọc tiếp</router-link>
                      <div class="ms-3 d-none d-md-block float-end">
                          <small class="text-muted me-2" v-for="t in post.tags" :key="t">#{{t}}</small>
                      </div>
                  </div>
                </div>
              </div>
            </article>
          </div>

          <nav aria-label="Page navigation" v-if="totalPages > 1">
            <ul class="pagination justify-content-center">
              <li class="page-item" :class="{ disabled: currentPage === 1 }"><a class="page-link" href="#" @click.prevent="changePage(currentPage - 1)">Trước</a></li>
              <li class="page-item" v-for="page in totalPages" :key="page" :class="{ active: currentPage === page }"><a class="page-link" href="#" @click.prevent="changePage(page)">{{ page }}</a></li>
              <li class="page-item" :class="{ disabled: currentPage === totalPages }"><a class="page-link" href="#" @click.prevent="changePage(currentPage + 1)">Sau</a></li>
            </ul>
          </nav>
        </div>

        <div class="col-lg-4">
          <div class="sidebar-widget mb-5">
            <div class="card shadow-sm border-0">
              <div class="card-body">
                <h5 class="card-title fw-bold">Thống kê Blog</h5>
                <div class="blog-stats mt-3">
                  <div class="row text-center">
                    <div class="col-6"><h6 class="text-primary mb-1">{{ posts.length }}</h6><small>Bài viết</small></div>
                    <div class="col-6"><h6 class="text-primary mb-1">{{ categories.length }}</h6><small>Chủ đề</small></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div class="sidebar-widget mb-5">
            <div class="card shadow-sm border-0">
              <div class="card-body">
                <h5 class="card-title fw-bold mb-3">Chuyên mục</h5>
                <ul class="list-unstyled mb-0">
                  <li class="mb-2" v-for="cat in categories" :key="cat.name">
                    <a href="#" class="text-decoration-none d-flex justify-content-between align-items-center" @click.prevent="filterByCategory(cat.name)">
                      <span><i class="fas fa-folder me-2" :class="`text-${cat.color}`"></i>{{ cat.name }}</span>
                      <span class="badge rounded-pill" :class="`bg-${cat.color}`">{{ cat.count }}</span>
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div class="sidebar-widget mb-5">
              <div class="card shadow-sm border-0">
                  <div class="card-body">
                      <h5 class="card-title fw-bold mb-3">Mới nhất</h5>
                      <div class="popular-post mb-3 border-bottom pb-2" v-for="post in popularPosts" :key="post.id">
                          <router-link :to="`/blog/${post.id}`" class="text-decoration-none text-dark fw-bold">{{ post.title }}</router-link>
                          <br><small class="text-muted"><i class="far fa-calendar me-1"></i>{{ post.date }}</small>
                      </div>
                  </div>
              </div>
          </div>

          <div class="sidebar-widget">
            <div class="card shadow-sm border-0">
              <div class="card-body">
                <h5 class="card-title fw-bold mb-3">Tags phổ biến</h5>
                <div class="tags">
                  <a href="#" class="tag" v-for="tag in tags" :key="tag" @click.prevent="filterByTag(tag)">{{ tag }}</a>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  </section>
</template>

<style scoped>
.blog-filters { background: #f8f9fa; padding: 2rem; border-radius: 10px; }
.blog-post { border-bottom: 1px solid #e9ecef; padding-bottom: 2rem; transition: 0.3s; }
.blog-post:hover { transform: translateX(5px); }
.post-title a { color: #343a40; transition: color 0.3s ease; }
.post-title a:hover { color: var(--bs-primary); }
.sidebar-widget .card { border: none; box-shadow: 0 2px 15px rgba(0,0,0,0.1); }
.tags { display: flex; flex-wrap: wrap; gap: 0.5rem; }
.tag { display: inline-block; background: #f8f9fa; color: #495057; padding: 0.25rem 0.75rem; border-radius: 15px; font-size: 0.85rem; text-decoration: none; transition: all 0.3s ease; }
.tag:hover { background: var(--bs-primary); color: white; transform: translateY(-1px); }
@media (max-width: 768px) { .blog-post .row { flex-direction: column; } .blog-post .col-md-4 { margin-bottom: 1rem; } }
</style>