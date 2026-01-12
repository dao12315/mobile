const nodemailer = require('nodemailer');

async function testSendMail() {
  const transporter = nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 465,
    secure: true, // dùng SSL
    auth: {
      user: 'hoangdao2k4kk@gmail.com', // Gmail
      pass: 'ndhj mzmx azyl yjmd', // App Password
    },
  });

  const info = await transporter.sendMail({
    from: `"Test App" <YOUR_GMAIL@gmail.com>`,
    to: 'nguyendao512004@gmail.com',
    subject: 'Test gửi mail bằng App Password',
    text: 'Nếu bạn nhận được mail này, cấu hình App Password OK',
  });

  console.log('Message sent:', info.messageId);
}

testSendMail().catch(console.error);
