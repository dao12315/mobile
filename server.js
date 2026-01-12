const express = require('express');
const nodemailer = require('nodemailer');

const app = express();
app.use(express.json());

// cấu hình SMTP (test trực tiếp)
const transporter = nodemailer.createTransport({
  host: 'smtp.gmail.com',
  port: 465,
  secure: true,
  auth: {
    user: 'hoangdao2k4kk@gmail.com', // Gmail
    pass: 'ndhj mzmx azyl yjmd', // App Password
  },
});

// API test gửi mail
app.post('/test-mail', async (req, res) => {
  try {
    const { to } = req.body;

    if (!to) {
      return res.status(400).json({ message: 'Thiếu email người nhận' });
    }

    await transporter.sendMail({
      from: `"Backend Test" <YOUR_GMAIL@gmail.com>`,
      to,
      subject: 'Test mail từ backend',
      text: 'Nếu bạn nhận được mail này, backend gửi mail OK.',
    });

    res.json({ success: true, message: 'Gửi mail thành công' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false });
  }
});

app.listen(3000, () => {
  console.log('Server chạy tại http://localhost:3000');
});
