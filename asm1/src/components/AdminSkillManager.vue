<script setup>
import { ref, onMounted } from 'vue';
import axios from 'axios';

const skills = ref([]);
const isEditing = ref(false);
const editingId = ref(null);
const sName = ref(''); const sRate = ref(50); const sCategory = ref('hard');

const fetchData = async () => { try { skills.value = (await axios.get('http://localhost:3000/api/skills')).data; } catch {} };
const resetForm = () => { isEditing.value = false; editingId.value = null; sName.value = ''; sRate.value = 50; sCategory.value = 'hard'; };
const edit = (s) => { isEditing.value = true; editingId.value = s._id; sName.value = s.name; sRate.value = s.rate; sCategory.value = s.category; window.scrollTo({top:0, behavior:'smooth'}); };
const submit = async () => {
    try {
        const data = { name: sName.value, rate: sRate.value, category: sCategory.value };
        const url = `http://localhost:3000/api/skills${isEditing.value ? '/' + editingId.value : ''}`;
        const method = isEditing.value ? 'put' : 'post';
        await axios[method](url, data);
        alert('Thành công!'); resetForm(); fetchData();
    } catch { alert('Lỗi'); }
};
const remove = async (id) => { if(confirm('Xóa?')) { await axios.delete(`http://localhost:3000/api/skills/${id}`); fetchData(); } };
onMounted(fetchData);
</script>

<template>
    <div>
        <div class="card shadow-sm p-4 mb-5 border-success">
            <div class="d-flex justify-content-between mb-3"><h4 class="text-success">{{ isEditing ? 'Sửa Kỹ Năng' : 'Thêm Kỹ Năng' }}</h4><button v-if="isEditing" @click="resetForm" class="btn btn-secondary btn-sm">Hủy</button></div>
            <form @submit.prevent="submit">
                <div class="row g-3 align-items-end">
                    <div class="col-md-5"><label class="fw-bold">Tên</label><input v-model="sName" class="form-control" required></div>
                    <div class="col-md-3"><label class="fw-bold">Mức độ (%)</label><input v-model="sRate" type="number" class="form-control"></div>
                    <div class="col-md-4"><label class="fw-bold">Loại</label><select v-model="sCategory" class="form-select"><option value="hard">Kỹ năng Cứng</option><option value="soft">Kỹ năng Mềm</option></select></div>
                    <div class="col-12 mt-3"><button class="btn w-100 fw-bold" :class="isEditing?'btn-warning':'btn-success'">{{ isEditing?'CẬP NHẬT':'LƯU' }}</button></div>
                </div>
            </form>
        </div>
        <div class="row">
            <div class="col-md-6"><div class="card border-0 shadow-sm h-100"><div class="card-header bg-primary text-white">HARD SKILLS</div><ul class="list-group list-group-flush"><li v-for="s in skills.filter(x=>x.category!=='soft')" :key="s._id" class="list-group-item d-flex justify-content-between">{{ s.name }} ({{s.rate}}%) <div><button @click="edit(s)" class="btn btn-sm text-warning">Sửa</button><button @click="remove(s._id)" class="btn btn-sm text-danger">Xóa</button></div></li></ul></div></div>
            <div class="col-md-6"><div class="card border-0 shadow-sm h-100"><div class="card-header bg-success text-white">SOFT SKILLS</div><ul class="list-group list-group-flush"><li v-for="s in skills.filter(x=>x.category==='soft')" :key="s._id" class="list-group-item d-flex justify-content-between">{{ s.name }} ({{s.rate}}%) <div><button @click="edit(s)" class="btn btn-sm text-warning">Sửa</button><button @click="remove(s._id)" class="btn btn-sm text-danger">Xóa</button></div></li></ul></div></div>
        </div>
    </div>
</template>