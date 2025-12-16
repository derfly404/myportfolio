<script setup>
import { ref, onMounted } from 'vue';
import axios from 'axios';

const projects = ref([]);
const isEditing = ref(false);
const editingId = ref(null);
const pName = ref(''); const pTech = ref(''); const pDesc = ref(''); const pGithub = ref(''); 
const pDemo = ref(''); const pStart = ref(''); const pEnd = ref(''); const pTeam = ref(1); const pFile = ref(null);

const fetchData = async () => {
    try { projects.value = (await axios.get('http://localhost:3000/api/projects')).data; } catch (e) {}
};
const handleFile = (e) => pFile.value = e.target.files[0];
const resetForm = () => { 
    isEditing.value = false; editingId.value = null; 
    pName.value = ''; pTech.value = ''; pDesc.value = ''; pGithub.value = ''; pDemo.value = ''; 
    pStart.value = ''; pEnd.value = ''; pTeam.value = 1; pFile.value = null; 
    document.getElementById('pFileInput').value = '';
};
const edit = (p) => {
    isEditing.value = true; editingId.value = p._id;
    pName.value = p.name; pTech.value = p.technologies; pDesc.value = p.description;
    pGithub.value = p.github; pDemo.value = p.demo; pStart.value = p.startDate;
    pEnd.value = p.endDate; pTeam.value = p.teamSize;
    window.scrollTo({ top: 0, behavior: 'smooth' });
};
const submit = async () => {
    const fd = new FormData();
    fd.append('name', pName.value); fd.append('technologies', pTech.value); fd.append('description', pDesc.value);
    fd.append('github', pGithub.value); fd.append('demo', pDemo.value); fd.append('startDate', pStart.value);
    fd.append('endDate', pEnd.value); fd.append('teamSize', pTeam.value);
    if(pFile.value) fd.append('image', pFile.value);
    
    try {
        const url = `http://localhost:3000/api/projects${isEditing.value ? '/' + editingId.value : ''}`;
        const method = isEditing.value ? 'put' : 'post';
        await axios[method](url, fd);
        alert(isEditing.value ? 'Cập nhật xong!' : 'Thêm mới xong!');
        resetForm(); fetchData();
    } catch { alert('Lỗi!'); }
};
const remove = async (id) => { if(confirm('Xóa?')) { await axios.delete(`http://localhost:3000/api/projects/${id}`); fetchData(); } };
onMounted(fetchData);
</script>

<template>
    <div>
        <div class="card shadow-sm p-4 mb-5 border-primary">
            <div class="d-flex justify-content-between mb-3"><h4 class="text-primary">{{ isEditing ? 'Sửa Dự Án' : 'Thêm Dự Án' }}</h4><button v-if="isEditing" @click="resetForm" class="btn btn-secondary btn-sm">Hủy</button></div>
            <form @submit.prevent="submit">
                <div class="row g-3">
                    <div class="col-md-6"><label class="fw-bold">Tên</label><input v-model="pName" class="form-control" required></div>
                    <div class="col-md-6"><label class="fw-bold">Công nghệ</label><input v-model="pTech" class="form-control" required></div>
                    <div class="col-md-6"><label class="fw-bold">Ảnh</label><input type="file" id="pFileInput" @change="handleFile" class="form-control"></div>
                    <div class="col-md-6"><label class="fw-bold">Team Size</label><input v-model="pTeam" type="number" class="form-control"></div>
                    <div class="col-md-3"><label class="fw-bold">Start</label><input v-model="pStart" type="date" class="form-control"></div>
                    <div class="col-md-3"><label class="fw-bold">End</label><input v-model="pEnd" type="date" class="form-control"></div>
                    <div class="col-md-3"><label class="fw-bold">Github</label><input v-model="pGithub" class="form-control"></div>
                    <div class="col-md-3"><label class="fw-bold">Demo</label><input v-model="pDemo" class="form-control"></div>
                    <div class="col-12"><label class="fw-bold">Mô tả</label><textarea v-model="pDesc" class="form-control" rows="2"></textarea></div>
                    <div class="col-12 mt-3"><button class="btn w-100 fw-bold" :class="isEditing?'btn-warning':'btn-primary'">{{ isEditing?'CẬP NHẬT':'LƯU' }}</button></div>
                </div>
            </form>
        </div>
        <table class="table table-bordered table-hover bg-white"><thead class="table-dark"><tr><th>Ảnh</th><th>Tên</th><th>Hành động</th></tr></thead><tbody><tr v-for="p in projects" :key="p._id"><td><img v-if="p.image" :src="p.image" width="50"></td><td>{{ p.name }}</td><td><button @click="edit(p)" class="btn btn-warning btn-sm me-1">Sửa</button><button @click="remove(p._id)" class="btn btn-danger btn-sm">Xóa</button></td></tr></tbody></table>
    </div>
</template>