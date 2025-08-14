const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const server = http.createServer(app);
const io = socketIo(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
});

// 中间件
app.use(cors());
app.use(bodyParser.json());
app.use(express.static('public'));

// JWT密钥
const JWT_SECRET = 'your-secret-key-change-this';

// 存储用户数据（实际项目中应该使用数据库）
let users = [];
let documents = [
  {
    id: 1,
    title: '人工智能期刊投稿跟踪表',
    data: [
      {
        id: 1,
        journalName: 'Nature Machine Intelligence',
        impactFactor: '25.898',
        submissionDate: '2024-01-15',
        status: '审稿中',
        reviewerComments: '等待审稿意见',
        decision: '待定',
        notes: '高质量期刊，审稿周期较长'
      },
      {
        id: 2,
        journalName: 'IEEE Transactions on Pattern Analysis and Machine Intelligence',
        impactFactor: '17.861',
        submissionDate: '2024-01-20',
        status: '已提交',
        reviewerComments: '等待初审',
        decision: '待定',
        notes: '计算机视觉领域顶级期刊'
      }
    ]
  }
];

// 用户注册
app.post('/api/register', async (req, res) => {
  try {
    const { username, password, email } = req.body;
    
    // 检查是否已有2个用户
    if (users.length >= 2) {
      return res.status(400).json({ error: '已达到最大用户数量限制（2个用户）' });
    }
    
    // 检查用户名是否已存在
    if (users.find(user => user.username === username)) {
      return res.status(400).json({ error: '用户名已存在' });
    }
    
    // 加密密码
    const hashedPassword = await bcrypt.hash(password, 10);
    
    // 创建新用户
    const newUser = {
      id: users.length + 1,
      username,
      email,
      password: hashedPassword,
      createdAt: new Date()
    };
    
    users.push(newUser);
    
    // 生成JWT token
    const token = jwt.sign({ userId: newUser.id, username: newUser.username }, JWT_SECRET);
    
    res.json({ 
      message: '注册成功', 
      token,
      user: { id: newUser.id, username: newUser.username, email: newUser.email }
    });
  } catch (error) {
    res.status(500).json({ error: '注册失败' });
  }
});

// 用户登录
app.post('/api/login', async (req, res) => {
  try {
    const { username, password } = req.body;
    
    const user = users.find(u => u.username === username);
    if (!user) {
      return res.status(401).json({ error: '用户名或密码错误' });
    }
    
    const isValidPassword = await bcrypt.compare(password, user.password);
    if (!isValidPassword) {
      return res.status(401).json({ error: '用户名或密码错误' });
    }
    
    const token = jwt.sign({ userId: user.id, username: user.username }, JWT_SECRET);
    
    res.json({ 
      message: '登录成功', 
      token,
      user: { id: user.id, username: user.username, email: user.email }
    });
  } catch (error) {
    res.status(500).json({ error: '登录失败' });
  }
});

// 获取文档数据
app.get('/api/documents', (req, res) => {
  res.json(documents);
});

// 更新文档数据
app.post('/api/documents/:id', (req, res) => {
  const { id } = req.params;
  const { data } = req.body;
  
  const document = documents.find(doc => doc.id == id);
  if (document) {
    document.data = data;
    // 通知所有连接的客户端
    io.emit('documentUpdated', { documentId: id, data });
    res.json({ message: '文档更新成功' });
  } else {
    res.status(404).json({ error: '文档不存在' });
  }
});

// Socket.IO 连接处理
io.on('connection', (socket) => {
  console.log('用户连接:', socket.id);
  
  socket.on('joinDocument', (documentId) => {
    socket.join(`document-${documentId}`);
    console.log(`用户 ${socket.id} 加入文档 ${documentId}`);
  });
  
  socket.on('cellEdit', (data) => {
    // 广播给同一文档的其他用户
    socket.to(`document-${data.documentId}`).emit('cellEdited', data);
  });
  
  socket.on('disconnect', () => {
    console.log('用户断开连接:', socket.id);
  });
});

// 提供前端页面
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// 提供二维码页面
app.get('/qr', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'qr.html'));
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`服务器运行在端口 ${PORT}`);
  console.log(`访问 http://localhost:${PORT} 查看应用`);
  console.log(`生产环境URL: ${process.env.VERCEL_URL || process.env.HEROKU_APP_NAME ? `https://${process.env.HEROKU_APP_NAME}.herokuapp.com` : 'http://localhost:3000'}`);
});
