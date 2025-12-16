<script setup>
import { ref, onMounted } from 'vue';
import axios from 'axios';

const blogs = ref([]);
const isEditing = ref(false);
const editingId = ref(null);
const bTitle = ref(''); const bSummary = ref(''); const bContent = ref(''); 
const bCategory = ref('CongNghe'); const bTags = ref(''); const bFile = ref(null);

const fetchData = async () => { try { blogs.value = (await axios.get('http://localhost:3000/api/blogs')).data; } catch {} };
const handleFile = (e) => bFile.value = e.target.files[0];
const resetForm = () => { isEditing.value = false; editingId.value = null; bTitle.value = ''; bSummary.value = ''; bContent.value = ''; bCategory.value = 'CongNghe'; bTags.value = ''; bFile.value = null; document.getElementById('bFileInput').value = ''; };
const edit = (b) => {
    isEditing.value = true; editingId.value = b._id;
    bTitle.value = b.title; bSummary.value = b.summary; bContent.value = b.content;
    bCategory.value = b.category || 'CongNghe'; bTags.value = b.tags ? b.tags.join(', ') : '';
    window.scrollTo({top:0, behavior:'smooth'});
};
const submit = async () => {
    const fd = new FormData();
    fd.append('title', bTitle.value); fd.append('summary', bSummary.value); fd.append('content', bContent.value);
    fd.append('category', bCategory.value); fd.append('tags', bTags.value);
    if(bFile.value) fd.append('image', bFile.value);
    try {
        const url = `http://localhost:3000/api/blogs${isEditing.value ? '/' + editingId.value : ''}`;
        const method = isEditing.value ? 'put' : 'post';
        await axios[method](url, fd);
        alert('Thành công!'); resetForm(); fetchData();
    } catch { alert('Lỗi'); }
};
const remove = async (id) => { if(confirm('Xóa?')) { await axios.delete(`http://localhost:3000/api/blogs/${id}`); fetchData(); } };
onMounted(fetchData);
</script>

<template>
    <div>
        <div class="card shadow-sm p-4 mb-5 border-info">
            <div class="d-flex justify-content-between mb-3"><h4 class="text-info">{{ isEditing ? 'Sửa Bài' : 'Đăng Bài' }}</h4><button v-if="isEditing" @click="resetForm" class="btn btn-secondary btn-sm">Hủy</button></div>
            <form @submit.prevent="submit">
                <div class="row g-3">
                    <div class="col-md-8"><label class="fw-bold">Tiêu đề</label><input v-model="bTitle" class="form-control" required></div>
                    <div class="col-md-4"><label class="fw-bold">Ảnh</label><input type="file" id="bFileInput" @change="handleFile" class="form-control"></div>
                    <div class="col-md-6"><label class="fw-bold">Chuyên mục</label><select v-model="bCategory" class="form-select"><option value="Vue.js">Vue.js</option><option value="React">React</option><option value="Node.js">Node.js</option><option value="Khác">Khác</option></select></div>
                    <div class="col-md-6"><label class="fw-bold">Tags</label><input v-model="bTags" class="form-control" placeholder="VD: Tip, Code"></div>
                    <div class="col-12"><label class="fw-bold">Tóm tắt</label><input v-model="bSummary" class="form-control"></div>
                    <div class="col-12"><label class="fw-bold">Nội dung</label><textarea v-model="bContent" class="form-control" rows="5"></textarea></div>
                    <div class="col-12 mt-3"><button class="btn w-100 fw-bold text-white" :class="isEditing?'btn-warning':'btn-info'">{{ isEditing?'CẬP NHẬT':'ĐĂNG BÀI' }}</button></div>
                </div>
            </form>
        </div>
        <table class="table table-bordered table-hover bg-white"><thead class="table-dark"><tr><th>Ảnh</th><th>Tiêu đề</th><th>Chuyên mục</th><th>Hành động</th></tr></thead><tbody><tr v-for="b in blogs" :key="b._id"><td><img v-if="b.image" :src="b.image" width="50"></td><td>{{ b.title }}</td><td>{{ b.category }}</td><td><button @click="edit(b)" class="btn btn-warning btn-sm me-1">Sửa</button><button @click="remove(b._id)" class="btn btn-danger btn-sm">Xóa</button></td></tr></tbody></table>
    </div>
</template>