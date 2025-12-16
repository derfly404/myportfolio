<script setup>
import { ref } from 'vue';
import axios from 'axios';
import { useRouter } from 'vue-router';

const router = useRouter();
const username = ref('');
const password = ref('');
const errorMsg = ref('');

const handleLogin = async () => {
    try {
        const res = await axios.post('http://localhost:3000/api/login', {
            username: username.value,
            password: password.value
        });

        // Nếu thành công
        if (res.data.success) {
            // Lưu token vào localStorage để trình duyệt nhớ là đã đăng nhập
            localStorage.setItem('adminToken', res.data.token);
            alert('Đăng nhập thành công!');
            // Chuyển hướng vào trang Admin
            router.push('/admin');
        }
    } catch (err) {
        errorMsg.value = 'Sai tên đăng nhập hoặc mật khẩu!';
        console.error(err);
    }
};
</script>

<template>
    <div class="login-container d-flex justify-content-center align-items-center vh-100 bg-light">
        <div class="card shadow p-4" style="width: 400px;">
            <h3 class="text-center text-primary mb-4 fw-bold"> Đăng Nhập Admin</h3>
            
            <form @submit.prevent="handleLogin">
                <div class="mb-3">
                    <label class="form-label fw-bold">Tài khoản</label>
                    <input v-model="username" type="text" class="form-control" required placeholder="admin">
                </div>
                
                <div class="mb-3">
                    <label class="form-label fw-bold">Mật khẩu</label>
                    <input v-model="password" type="password" class="form-control" required placeholder="******">
                </div>

                <div v-if="errorMsg" class="alert alert-danger text-center p-2">
                    {{ errorMsg }}
                </div>

                <button class="btn btn-primary w-100 fw-bold py-2">ĐĂNG NHẬP</button>
            </form>
            
            <div class="text-center mt-3">
                <router-link to="/" class="text-decoration-none"> Về trang chủ</router-link>
            </div>
        </div>
    </div>
</template>

<style scoped>  
    .login-container .card {
  animation: slideUp 0.6s ease;
  border: none;
  border-top: 4px solid var(--bs-primary);
  box-shadow: 0 20px 50px rgba(0,0,0,0.1);
  position: relative;
  overflow: hidden;
}

.login-container .card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 5px;
  background: linear-gradient(90deg, var(--bs-primary), var(--bs-info), var(--bs-success));
  animation: rainbow 3s infinite linear;
}

.login-container input {
  transition: all 0.3s ease;
  border: 2px solid #dee2e6;
  padding: 12px 15px;
  border-radius: 8px;
}

.login-container input:focus {
  box-shadow: 0 0 0 0.25rem rgba(0,123,255,0.25);
  transform: translateY(-2px);
  border-color: var(--bs-primary);
}

.login-container .btn {
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
  font-weight: 600;
  letter-spacing: 0.5px;
}

.login-container .btn::after {
  content: '';
  position: absolute;
  top: 50%;
  left: 50%;
  width: 0;
  height: 0;
  border-radius: 50%;
  background: rgba(255,255,255,0.3);
  transform: translate(-50%, -50%);
  transition: width 0.6s, height 0.6s;
}

.login-container .btn:hover::after {
  width: 300px;
  height: 300px;
}

.login-container .btn:hover {
  transform: translateY(-3px);
  box-shadow: 0 10px 25px rgba(0,0,0,0.2);
}

.login-container .alert {
  animation: shake 0.5s ease;
  border: none;
  border-left: 4px solid var(--bs-danger);
}

.login-container .text-decoration-none {
  transition: all 0.3s ease;
  position: relative;
}

.login-container .text-decoration-none::after {
  content: '';
  position: absolute;
  bottom: -2px;
  left: 0;
  width: 0;
  height: 2px;
  background: var(--bs-primary);
  transition: width 0.3s ease;
}

.login-container .text-decoration-none:hover::after {
  width: 100%;
}

.login-container .text-decoration-none:hover {
  color: var(--bs-primary) !important;
  transform: translateX(5px);
}

@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(50px) scale(0.9);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

@keyframes rainbow {
  0% { background-position: 0% 0%; }
  100% { background-position: 200% 0%; }
}

@keyframes shake {
  0%, 100% { transform: translateX(0); }
  10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
  20%, 40%, 60%, 80% { transform: translateX(5px); }
}

/* Hiệu ứng cho label */
.login-container .form-label {
  transition: all 0.3s ease;
  display: inline-block;
}

.login-container input:focus + .form-label {
  transform: translateY(-5px);
  color: var(--bs-primary);
}
</style>