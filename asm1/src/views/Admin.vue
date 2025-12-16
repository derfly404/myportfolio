<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
// Import component con
import AdminProjectManager from '../components/AdminProjectManager.vue';
import AdminSkillManager from '../components/AdminSkillManager.vue';
import AdminBlogManager from '../components/AdminBlogManager.vue';

const router = useRouter();
const activeTab = ref('projects');

const logout = () => {
    localStorage.removeItem('adminToken');
    router.push('/login');
};
</script>

<template>
  <div class="container mt-4 mb-5">
    <div class="d-flex justify-content-between align-items-center mb-4 border-bottom pb-3">
        <h2 class="text-primary fw-bold m-0">HỆ THỐNG QUẢN TRỊ</h2>
        <button @click="logout" class="btn btn-outline-danger btn-sm"><i class="fas fa-sign-out-alt me-2"></i>Đăng xuất</button>
    </div>
    
    <div class="d-flex justify-content-center mb-4 gap-3">
        <button class="btn btn-lg px-4" :class="activeTab==='projects' ? 'btn-primary' : 'btn-outline-secondary'" @click="activeTab='projects'">Dự Án</button>
        <button class="btn btn-lg px-4" :class="activeTab==='skills' ? 'btn-success' : 'btn-outline-secondary'" @click="activeTab='skills'">Kỹ Năng</button>
        <button class="btn btn-lg px-4" :class="activeTab==='blogs' ? 'btn-info text-white' : 'btn-outline-secondary'" @click="activeTab='blogs'">Bài Viết</button>
    </div>

    <div class="admin-content">
        <AdminProjectManager v-if="activeTab === 'projects'" />
        <AdminSkillManager v-if="activeTab === 'skills'" />
        <AdminBlogManager v-if="activeTab === 'blogs'" />
    </div>
  </div>
</template>