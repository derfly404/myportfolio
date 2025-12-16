import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import Admin from '../views/Admin.vue';
import ProjectDetail from '../views/ProjectDetail.vue';
import BlogDetail from '../views/BlogDetail.vue';
import Login from '../views/Login.vue';

const routes = [
    {
        path: '/',
        name: 'Home',
        component: Home
    },
    {
        path: '/about',
        name: 'About',
        component: () => import('../views/About.vue')
    },
    {
        path: '/skills',
        name: 'Skills',
        component: () => import('../views/Skills.vue')
    },
    {
        path: '/blog',
        name: 'Blog',
        component: () => import('../views/Blog.vue')
    },
    {
        path: '/contact',
        name: 'Contact',
        component: () => import('../views/Contact.vue')
    },
    {
        path: '/admin', component: Admin
    },
    {
        path: '/project/:id', component: ProjectDetail
    },
    {
        path: '/blog/:id', component: BlogDetail
    },
    { path: '/login', component: Login },

    // Route Admin (Cần bảo vệ)
    {
        path: '/admin',
        component: Admin,
        meta: { requiresAuth: true } // Đánh dấu là cần đăng nhập
    }
]

const router = createRouter({
    history: createWebHistory(),
    routes
})

// --- NAVIGATION GUARD (Bảo vệ đường dẫn) ---
router.beforeEach((to, from, next) => {
    // Kiểm tra xem route cần đến có yêu cầu auth không
    if (to.meta.requiresAuth) {
        // Kiểm tra xem có token trong localStorage chưa
        const token = localStorage.getItem('adminToken');
        if (token) {
            next(); // Có token -> Cho qua
        } else {
            next('/login'); // Không có -> Đá về Login
        }
    } else {
        next(); // Route thường -> Cho qua
    }
});

export default router