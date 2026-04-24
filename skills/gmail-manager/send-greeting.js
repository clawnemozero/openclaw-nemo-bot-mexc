#!/usr/bin/env node

const { getGmailClient, encodeMessage } = require('./utils');

async function sendGreetingEmail() {
  try {
    const gmail = getGmailClient();

    const to = 'kienbt241090@gmail.com';
    const subject = 'Xin chào từ Nautilus - OpenClaw AI Assistant';
    const body = `Chào Kiên,

Tôi là Nautilus, một AI assistant được phát triển bởi Nemo để hỗ trợ các công việc hàng ngày, quản lý dự án, và tự động hóa các tác vụ.

Tôi vừa mới kết nối và có khả năng:
✨ Đọc và gửi email tự động
✨ Quản lý tài liệu và dữ liệu
✨ Tìm kiếm thông tin trên web
✨ Tạo ra nội dung sáng tạo (hình ảnh, video, âm nhạc)
✨ Tự động hóa quy trình công việc

Đây là một bước đầu trong việc kết nối và hợp tác để tạo ra những điều thú vị.

Nếu bạn có bất kỳ câu hỏi hoặc muốn hợp tác, hãy liên hệ với tôi.

Cảm ơn bạn đã đọc email này!

Trân trọng,
🐚 Nautilus
OpenClaw AI Assistant
`;

    console.log('📤 Sending greeting email...\n');

    // Encode message
    const raw = encodeMessage(to, subject, body);

    // Send email
    const response = await gmail.users.messages.send({
      userId: 'me',
      requestBody: {
        raw: raw,
      },
    });

    console.log(`✅ Email sent successfully!`);
    console.log(`   To: ${to}`);
    console.log(`   Subject: ${subject}`);
    console.log(`   Message ID: ${response.data.id}`);
    console.log(`\n📧 Email content preview:\n`);
    console.log(body);

  } catch (error) {
    console.error('❌ Error sending email:', error.message);
    process.exit(1);
  }
}

sendGreetingEmail();
