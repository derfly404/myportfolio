<script setup>
import { ref } from 'vue';
import axios from 'axios';
import { Modal } from 'bootstrap'; // Import để dùng Modal

const formData = ref({
  name: '', email: '', subject: '', projectType: '', budget: '', message: ''
});
const loading = ref(false);

const submitForm = async () => {
  loading.value = true;
  try {
    const res = await axios.post('http://localhost:3000/api/contact', {
      name: formData.value.name,
      email: formData.value.email,
      message: formData.value.message,
      subject: formData.value.subject,
      projectType: formData.value.projectType,
      budget: formData.value.budget
    });

    // Hiện Modal thành công
    const modalElement = document.getElementById('successModal');
    if(modalElement) {
        const successModal = new Modal(modalElement);
        successModal.show();
    } else { alert(res.data.message); }

    // Reset Form
    formData.value = { name: '', email: '', subject: '', projectType: '', budget: '', message: '' };

  } catch (error) {
    alert("Gửi thất bại, vui lòng thử lại!");
  } finally {
    loading.value = false;
  }
};
</script>

<template>
  <section class="contact-section py-5">
    <div class="container">
      <div class="row">
        <div class="col-lg-8 mb-5">
          <div class="card shadow-sm">
            <div class="card-body p-4">
              <h3 class="card-title mb-4">Gửi tin nhắn cho tôi</h3>
              <form @submit.prevent="submitForm">
                <div class="row">
                  <div class="col-md-6 mb-3"><label class="form-label">Họ tên *</label><input type="text" class="form-control" required v-model="formData.name"></div>
                  <div class="col-md-6 mb-3"><label class="form-label">Email *</label><input type="email" class="form-control" required v-model="formData.email"></div>
                </div>
                <div class="mb-3"><label class="form-label">Tiêu đề *</label><input type="text" class="form-control" required v-model="formData.subject"></div>
                
                <div class="mb-3">
                  <label class="form-label">Loại dự án</label>
                  <select class="form-select" v-model="formData.projectType">
                    <option value="">Chọn loại dự án</option><option value="web">Web App</option><option value="mobile">Mobile App</option><option value="other">Khác</option>
                  </select>
                </div>
                
                <div class="mb-3"><label class="form-label">Ngân sách (VND)</label>
                    <select class="form-select" v-model="formData.budget">
                        <option value="">Chọn ngân sách</option>
                        <option value="<500k">Dưới 500.000</option>
                        <option value="500k-1m">500.000 - 1.000.000</option>
                        <option value=">1m">Trên 1.000.000</option>
                    </select>
                </div>
                
                <div class="mb-3"><label class="form-label">Nội dung *</label><textarea class="form-control" rows="6" required v-model="formData.message"></textarea></div>
                <button type="submit" class="btn btn-primary btn-lg" :disabled="loading">
                  <span v-if="loading"><span class="spinner-border spinner-border-sm me-2"></span>Đang gửi...</span>
                  <span v-else><i class="fas fa-paper-plane me-2"></i>Gửi tin nhắn</span>
                </button>
              </form>
            </div>
          </div>
        </div>

        <div class="col-lg-4">
           <div class="contact-info mb-5">
              <h4 class="mb-4">Thông tin liên hệ</h4>
              <div class="contact-item d-flex mb-4"><div class="contact-icon me-3"><i class="fas fa-map-marker-alt fa-2x text-primary"></i></div><div><h6>Địa chỉ</h6><p class="text-muted mb-0">Đà Nẵng, Việt Nam</p></div></div>
              <div class="contact-item d-flex mb-4"><div class="contact-icon me-3"><i class="fas fa-phone fa-2x text-success"></i></div><div><h6>Điện thoại</h6><p class="text-muted mb-0">+84 949 713 958</p></div></div>
              <div class="contact-item d-flex mb-4"><div class="contact-icon me-3"><i class="fas fa-envelope fa-2x text-info"></i></div><div><h6>Email</h6><p class="text-muted mb-0">thangduongquyet549@gmail.com</p></div></div>
           </div>
        </div>
      </div>
    </div>

    <div class="modal fade" id="successModal" tabindex="-1">
      <div class="modal-dialog">
        <div class="modal-content">
          <div class="modal-header"><h5 class="modal-title text-success"><i class="fas fa-check-circle me-2"></i>Thành công!</h5><button type="button" class="btn-close" data-bs-dismiss="modal"></button></div>
          <div class="modal-body"><p>Cảm ơn bạn đã liên hệ! Thông tin của bạn đã được gửi.</p></div>
          <div class="modal-footer"><button type="button" class="btn btn-primary" data-bs-dismiss="modal">Đóng</button></div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.contact-form .form-control:focus { border-color: var(--bs-primary); box-shadow: 0 0 0 0.2rem rgba(0,123,255,0.25); }
.contact-icon { flex-shrink: 0; width: 50px; text-align: center; }
.card { transition: all 0.3s ease; border: 1px solid rgba(0,0,0,0.05); }
.card:hover { transform: translateY(-5px); box-shadow: 0 15px 35px rgba(0,0,0,0.1) !important; border-color: var(--bs-primary); }
.contact-item { transition: all 0.3s ease; padding: 1rem; border-radius: 10px; border: 1px solid transparent; }
.contact-item:hover { background: rgba(0,0,0,0.03); transform: translateX(10px); border-color: rgba(0,0,0,0.05); box-shadow: 0 5px 15px rgba(0,0,0,0.05); }
.contact-item:hover .contact-icon i { transform: scale(1.2); }
</style>