// server/index.js
import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import nodemailer from 'nodemailer';
import dotenv from 'dotenv';
import multer from 'multer';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';
import jwt from 'jsonwebtoken';

// Cấu hình dotenv
dotenv.config();

const app = express();
// Nếu port chưa được set trong .env, mặc định là 3000
const PORT = process.env.PORT || 3000;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Middleware
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// KẾT NỐI MONGODB ATLAS
const uri = process.env.MONGO_URI;

// Kiểm tra xem URI có tồn tại không
if (!uri) {
    console.error('❌ Lỗi: Chưa cấu hình MONGO_URI trong file .env');
    process.exit(1);
}

mongoose.connect(uri)
    .then(() => console.log('✅ Đã kết nối MongoDB Atlas thành công!'))
    .catch(err => {
        console.error('❌ Lỗi kết nối MongoDB Atlas:', err);
    });


const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        const uploadPath = 'uploads/';
        // Kiểm tra nếu chưa có thư mục thì tạo
        if (!fs.existsSync(uploadPath)) {
            fs.mkdirSync(uploadPath);
        }
        cb(null, uploadPath);
    },
    filename: (req, file, cb) => {
        // Đặt tên file = thời gian hiện tại + tên gốc để tránh trùng
        cb(null, Date.now() + '-' + file.originalname);
    }
});
const upload = multer({ storage: storage });

// ĐỊNH NGHĨA MODEL (SCHEMAS)
const ProjectSchema = new mongoose.Schema({
    name: String,
    image: String, // Đường dẫn file ảnh
    technologies: String,
    description: String,
    teamSize: Number,
    github: String,    // Link Github
    demo: String,      // Link Live Demo
    startDate: String, // Ngày bắt đầu
    endDate: String    // Ngày kết thúc
});
const Project = mongoose.model('Project', ProjectSchema);

// Kỹ năng (Skill)
const SkillSchema = new mongoose.Schema({
    name: String,
    rate: Number,
    category: String // 'frontend', 'backend', 'other'
});
const Skill = mongoose.model('Skill', SkillSchema);

const Blog = mongoose.model('Blog', new mongoose.Schema({
    title: String,
    image: String,
    summary: String,
    content: String,
    category: String,
    tags: [String],
    createdAt: { type: Date, default: Date.now }
}));

const Contact = mongoose.model('Contact', new mongoose.Schema({
    name: String,
    email: String,
    message: String,
    date: { type: Date, default: Date.now }
}));

app.post('/api/login', (req, res) => {
    const { username, password } = req.body;

    // Lấy thông tin từ .env để so sánh
    const adminUser = process.env.ADMIN_USER;
    const adminPass = process.env.ADMIN_PASS;

    if (username === adminUser && password === adminPass) {
        // Nếu đúng, tạo Token
        const token = jwt.sign({ role: 'admin' }, process.env.JWT_SECRET || 'secret', { expiresIn: '2h' });
        res.json({ success: true, token, message: 'Đăng nhập thành công' });
    } else {
        res.status(401).json({ success: false, message: 'Sai tên đăng nhập hoặc mật khẩu' });
    }
});

// API ROUTES
app.get('/api/projects', async (req, res) => res.json(await Project.find()));

// API Lấy chi tiết 1 dự án
app.get('/api/projects/:id', async (req, res) => {
    try {
        const project = await Project.findById(req.params.id);
        res.json(project);
    } catch (err) { res.status(404).json({ message: "Not found" }); }
});

app.get('/api/skills', async (req, res) => res.json(await Skill.find()));

app.get('/api/blogs', async (req, res) => res.json(await Blog.find().sort({ createdAt: -1 })));

app.get('/api/blogs/:id', async (req, res) => {
    try {
        const blog = await Blog.findById(req.params.id);
        res.json(blog);
    } catch (err) { res.status(404).json({ message: "Not found" }); }
});

// Gửi liên hệ & Email
app.post('/api/contact', async (req, res) => {
    try {
        // Nhận đầy đủ dữ liệu từ Frontend
        const { name, email, message, subject, projectType, budget } = req.body;

        // Lưu vào Database
        // Schema Contact chỉ có field 'message', gộp thông tin vào đó để lưu trữ
        const fullMessageForDB = `[${subject || 'No Subject'}] - Loại: ${projectType} - Ngân sách: ${budget}\n\n${message}`;

        await Contact.create({
            name,
            email,
            message: fullMessageForDB
        });

        // Cấu hình gửi mail
        const transporter = nodemailer.createTransport({
            service: 'gmail',
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASS
            }
        });

        // Tạo nội dung HTML
        const htmlContent = createEmailTemplate({ name, email, message, subject, projectType, budget });

        // Gửi mail
        await transporter.sendMail({
            from: `"Portfolio Contact" <${process.env.EMAIL_USER}>`, // Tên người gửi
            to: process.env.EMAIL_USER,
            replyTo: email, // Bấm reply là trả lời
            subject: `[Liên Hệ Mới] ${subject || name}`,
            html: htmlContent
        });

        res.json({ success: true, message: 'Đã gửi thành công!' });
    } catch (error) {
        console.error("Lỗi gửi mail:", error);
        res.status(500).json({ success: false, message: 'Lỗi server khi gửi mail' });
    }
});

// --- HÀM TẠO GIAO DIỆN EMAIL (HTML) ---
const createEmailTemplate = (data) => {
    // Format tiền tệ
    const budgetText = data.budget ? data.budget : 'Chưa rõ';

    return `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background-color: #f4f4f4; padding: 20px; border-radius: 10px;">
        <div style="background: linear-gradient(135deg, #0d6efd, #0dcaf0); padding: 30px; text-align: center; border-radius: 10px 10px 0 0; color: white;">
            <h1 style="margin: 0; font-size: 24px;"> Liên Hệ Mới!</h1>
            <p style="margin: 10px 0 0; opacity: 0.9;">Từ Website Portfolio của bạn</p>
        </div>

        <div style="background-color: white; padding: 30px; border-radius: 0 0 10px 10px; box-shadow: 0 4px 15px rgba(0,0,0,0.05);">
            <p style="font-size: 16px; color: #333;">Chào <strong>Admin</strong>,<br>Bạn vừa nhận được một yêu cầu liên hệ mới:</p>

            <table style="width: 100%; border-collapse: collapse; margin-top: 20px;">
                <tr style="border-bottom: 1px solid #eee;">
                    <td style="padding: 10px 0; color: #666; width: 120px;"><strong> Họ tên:</strong></td>
                    <td style="padding: 10px 0; color: #333; font-weight: bold;">${data.name}</td>
                </tr>
                <tr style="border-bottom: 1px solid #eee;">
                    <td style="padding: 10px 0; color: #666;"><strong> Email:</strong></td>
                    <td style="padding: 10px 0; color: #0d6efd;">${data.email}</td>
                </tr>
                <tr style="border-bottom: 1px solid #eee;">
                    <td style="padding: 10px 0; color: #666;"><strong> Tiêu đề:</strong></td>
                    <td style="padding: 10px 0; color: #333;">${data.subject}</td>
                </tr>
                <tr style="border-bottom: 1px solid #eee;">
                    <td style="padding: 10px 0; color: #666;"><strong> Dự án:</strong></td>
                    <td style="padding: 10px 0; color: #333;">
                        <span style="background: #e7f1ff; color: #0d6efd; padding: 4px 8px; border-radius: 4px; font-size: 13px; font-weight: bold;">
                            ${data.projectType}
                        </span>
                    </td>
                </tr>
                <tr style="border-bottom: 1px solid #eee;">
                    <td style="padding: 10px 0; color: #666;"><strong> Ngân sách:</strong></td>
                    <td style="padding: 10px 0; color: #198754; font-weight: bold;">${data.budget}</td>
                </tr>
            </table>

            <div style="margin-top: 25px;">
                <p style="color: #666; margin-bottom: 10px;"><strong> Nội dung tin nhắn:</strong></p>
                <div style="background-color: #f8f9fa; padding: 15px; border-left: 4px solid #0d6efd; border-radius: 4px; color: #555; line-height: 1.6;">
                    ${data.message.replace(/\n/g, '<br>')}
                </div>
            </div>

            <div style="text-align: center; margin-top: 30px;">
                <a href="mailto:${data.email}" style="background-color: #0d6efd; color: white; padding: 12px 25px; text-decoration: none; border-radius: 50px; font-weight: bold; display: inline-block; box-shadow: 0 4px 10px rgba(13, 110, 253, 0.3);">Phản hồi ngay</a>
            </div>
        </div>
        
        <div style="text-align: center; margin-top: 20px; color: #999; font-size: 12px;">
            <p>© 2025 Portfolio System.</p>
        </div>
    </div>
    `;
};

// --- API QUẢN LÝ DỰ ÁN (PROJECTS) ---
// Thêm dự án mới
// Upload ảnh: upload.single('image') sẽ xử lý file gửi lên có key là 'image'
app.post('/api/projects', upload.single('image'), async (req, res) => {
    try {
        const url = req.protocol + '://' + req.get('host');
        const imagePath = req.file ? url + '/uploads/' + req.file.filename : ''; // Tạo đường dẫn ảnh đầy đủ

        const newProject = new Project({
            ...req.body, // Lấy các text field (name, github, demo...)
            image: imagePath
        });
        await newProject.save();
        res.json(newProject);
    } catch (err) { res.status(500).json(err); }
});

// --- API SỬA DỰ ÁN (PUT) ---
app.put('/api/projects/:id', upload.single('image'), async (req, res) => {
    try {
        const url = req.protocol + '://' + req.get('host');

        // Lấy dữ liệu cũ để giữ lại
        const oldProject = await Project.findById(req.params.id);

        // Nếu có up ảnh mới thì lấy ảnh mới, không thì giữ ảnh cũ
        let imagePath = oldProject.image;
        if (req.file) {
            imagePath = url + '/uploads/' + req.file.filename;
        }

        const updateData = {
            ...req.body, // Lấy tên, mô tả, công nghệ... mới
            image: imagePath
        };

        const updatedProject = await Project.findByIdAndUpdate(req.params.id, updateData, { new: true });
        res.json(updatedProject);
    } catch (err) { res.status(500).json(err); }
});

// Xóa dự án
app.delete('/api/projects/:id', async (req, res) => {
    await Project.findByIdAndDelete(req.params.id);
    res.json({ message: 'Deleted' });
});

// --- API QUẢN LÝ KỸ NĂNG (SKILLS) ---
app.post('/api/skills', async (req, res) => res.json(await Skill.create(req.body)));
app.delete('/api/skills/:id', async (req, res) => {
    await Skill.findByIdAndDelete(req.params.id);
    res.json({ message: 'Deleted' });
});

// --- API SỬA KỸ NĂNG (PUT) ---
app.put('/api/skills/:id', async (req, res) => {
    try {
        const updatedSkill = await Skill.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(updatedSkill);
    } catch (err) { res.status(500).json(err); }
});

// --- API QUẢN LÝ BLOG ---
app.post('/api/blogs', upload.single('image'), async (req, res) => {
    try {
        const url = req.protocol + '://' + req.get('host');
        const imagePath = req.file ? url + '/uploads/' + req.file.filename : '';

        // Xử lý Tags: Chuyển chuỗi "Vue, React" thành mảng ["Vue", "React"]
        const tagsArray = req.body.tags ? req.body.tags.split(',').map(tag => tag.trim()) : [];

        const newBlog = await Blog.create({
            title: req.body.title,
            summary: req.body.summary,
            content: req.body.content,
            category: req.body.category, // Lưu chuyên mục
            tags: tagsArray,             // Lưu mảng tags
            image: imagePath
        });
        res.json(newBlog);
    } catch (err) { res.status(500).json(err); }
});

app.put('/api/blogs/:id', upload.single('image'), async (req, res) => {
    try {
        const url = req.protocol + '://' + req.get('host');
        const oldBlog = await Blog.findById(req.params.id);

        let imagePath = oldBlog.image;
        if (req.file) {
            imagePath = url + '/uploads/' + req.file.filename;
        }

        // Xử lý Tags khi sửa
        const tagsArray = req.body.tags ? req.body.tags.split(',').map(tag => tag.trim()) : oldBlog.tags;

        const updateData = {
            title: req.body.title,
            summary: req.body.summary,
            content: req.body.content,
            category: req.body.category,
            tags: tagsArray,
            image: imagePath
        };

        const updatedBlog = await Blog.findByIdAndUpdate(req.params.id, updateData, { new: true });
        res.json(updatedBlog);
    } catch (err) { res.status(500).json(err); }
});

app.delete('/api/blogs/:id', async (req, res) => {
    try {
        await Blog.findByIdAndDelete(req.params.id);
        res.json({ message: 'Deleted' });
    } catch (err) { res.status(500).json(err); }
});

// HÀM SEED DATA
const seedData = async () => {
    try {
        const pCount = await Project.countDocuments();
        if (pCount === 0) {
            console.log("--> Đang tạo dữ liệu mẫu lên Cloud...");
            await Project.create([
                { name: "Website E-commerce", image: "https://via.placeholder.com/300", technologies: "VueJS, NodeJS", teamSize: 3, startDate: "01/2025", endDate: "03/2025", description: "Dự án tốt nghiệp." },
                { name: "App Quản lý Chi tiêu", image: "https://via.placeholder.com/300", technologies: "React Native", teamSize: 1, startDate: "10/2024", endDate: "11/2024", description: "Ứng dụng mobile cá nhân." }
            ]);
            await Skill.create([
                { name: "HTML/CSS", rate: 85, type: "hard" },
                { name: "Teamwork", rate: 90, type: "soft" }
            ]);
            await Blog.create([
                { title: "Lập trình Web 2025", image: "https://via.placeholder.com/300", summary: "Công nghệ mới...", content: "Nội dung chi tiết..." }
            ]);
            console.log("--> Hoàn tất tạo dữ liệu mẫu!");
        }
    } catch (error) {
        console.log("Lỗi tạo dữ liệu mẫu:", error);
    }
};

// Start Server
app.listen(PORT, async () => {
    console.log(`🚀 Server đang chạy tại http://localhost:${PORT}`);
    setTimeout(seedData, 3000);
});