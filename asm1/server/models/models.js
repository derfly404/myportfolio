// models.js
const mongoose = require('mongoose');

// Schema cho Dự án (Project) 
const ProjectSchema = new mongoose.Schema({
    name: String,
    image: String,
    technologies: [String], // Công nghệ sử dụng
    teamSize: Number,       // Số lượng người tham gia
    startDate: Date,
    endDate: Date,
    description: String
});

// Schema cho Kỹ năng (Skill) [cite: 31]
const SkillSchema = new mongoose.Schema({
    name: String,
    type: { type: String, enum: ['Hard', 'Soft'] }, // Cứng hoặc Mềm
    level: Number // 1-100%
});

// Schema cho Bài viết (Blog) [cite: 35, 36]
const PostSchema = new mongoose.Schema({
    title: String,
    content: String,
    image: String,
    createdAt: { type: Date, default: Date.now }
});

// Schema cho Liên hệ (Contact) [cite: 38]
const ContactSchema = new mongoose.Schema({
    name: String,
    email: String,
    message: String,
    date: { type: Date, default: Date.now }
});

module.exports = {
    Project: mongoose.model('Project', ProjectSchema),
    Skill: mongoose.model('Skill', SkillSchema),
    Post: mongoose.model('Post', PostSchema),
    Contact: mongoose.model('Contact', ContactSchema)
};