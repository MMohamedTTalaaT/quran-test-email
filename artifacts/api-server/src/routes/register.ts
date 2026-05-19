import { Router } from "express";
import nodemailer from "nodemailer";

const router = Router();

// POST /api/register
router.post("/register", async (req, res) => {
  const { name, email, phone, country, experience, teachingMode, source, motivation } = req.body;

  // Basic validation
  if (!name || !email || !phone || !country || !experience || !teachingMode) {
    return res.status(400).json({ success: false, message: "الرجاء ملء جميع الحقول المطلوبة" });
  }

  const experienceLabels: Record<string, string> = {
    new: "مبتدئ — أقل من سنة",
    junior: "1 - 3 سنوات",
    mid: "3 - 7 سنوات",
    senior: "أكثر من 7 سنوات",
  };

  const modeLabels: Record<string, string> = {
    online: "أونلاين (عن بُعد) فقط",
    offline: "حضوري فقط",
    both: "كلاهما",
  };

  const sourceLabels: Record<string, string> = {
    social: "وسائل التواصل الاجتماعي",
    friend: "توصية من زميل أو صديق",
    search: "محركات البحث",
    event: "فعالية أو مؤتمر",
    other: "أخرى",
  };

  // Configure nodemailer transporter using env variables
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.GMAIL_USER,     // set in environment: your sending gmail
      pass: process.env.GMAIL_APP_PASS, // Gmail App Password (not regular password)
    },
  });

  const htmlBody = `
    <div dir="rtl" style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; border: 1px solid #e0e0e0; border-radius: 12px; overflow: hidden;">
      <div style="background: #1a3a5c; padding: 24px; text-align: center;">
        <h1 style="color: #f0c040; margin: 0; font-size: 24px;">⭐ أكاديمية دريم</h1>
        <p style="color: #ffffff; margin: 8px 0 0; font-size: 14px;">طلب تسجيل جديد في البرنامج التدريبي</p>
      </div>
      <div style="padding: 32px; background: #ffffff;">
        <table style="width: 100%; border-collapse: collapse;">
          <tr style="border-bottom: 1px solid #f0f0f0;">
            <td style="padding: 12px 8px; font-weight: bold; color: #555; width: 40%;">الاسم الكامل</td>
            <td style="padding: 12px 8px; color: #111;">${name}</td>
          </tr>
          <tr style="border-bottom: 1px solid #f0f0f0; background: #fafafa;">
            <td style="padding: 12px 8px; font-weight: bold; color: #555;">البريد الإلكتروني</td>
            <td style="padding: 12px 8px; color: #111;">${email}</td>
          </tr>
          <tr style="border-bottom: 1px solid #f0f0f0;">
            <td style="padding: 12px 8px; font-weight: bold; color: #555;">رقم الهاتف / واتساب</td>
            <td style="padding: 12px 8px; color: #111;">${phone}</td>
          </tr>
          <tr style="border-bottom: 1px solid #f0f0f0; background: #fafafa;">
            <td style="padding: 12px 8px; font-weight: bold; color: #555;">الدولة</td>
            <td style="padding: 12px 8px; color: #111;">${country}</td>
          </tr>
          <tr style="border-bottom: 1px solid #f0f0f0;">
            <td style="padding: 12px 8px; font-weight: bold; color: #555;">سنوات الخبرة</td>
            <td style="padding: 12px 8px; color: #111;">${experienceLabels[experience] ?? experience}</td>
          </tr>
          <tr style="border-bottom: 1px solid #f0f0f0; background: #fafafa;">
            <td style="padding: 12px 8px; font-weight: bold; color: #555;">أسلوب التدريس</td>
            <td style="padding: 12px 8px; color: #111;">${modeLabels[teachingMode] ?? teachingMode}</td>
          </tr>
          <tr style="border-bottom: 1px solid #f0f0f0;">
            <td style="padding: 12px 8px; font-weight: bold; color: #555;">مصدر المعرفة بالأكاديمية</td>
            <td style="padding: 12px 8px; color: #111;">${sourceLabels[source] ?? source ?? "—"}</td>
          </tr>
          ${motivation ? `
          <tr style="background: #fafafa;">
            <td style="padding: 12px 8px; font-weight: bold; color: #555; vertical-align: top;">الهدف من البرنامج</td>
            <td style="padding: 12px 8px; color: #111; line-height: 1.7;">${motivation}</td>
          </tr>` : ""}
        </table>
      </div>
      <div style="background: #f5f5f5; padding: 16px; text-align: center;">
        <p style="margin: 0; color: #888; font-size: 12px;">© ${new Date().getFullYear()} أكاديمية دريم — هذا البريد أُرسل تلقائياً عند تعبئة نموذج التسجيل</p>
      </div>
    </div>
  `;

  try {
    await transporter.sendMail({
      from: `"أكاديمية دريم" <${process.env.GMAIL_USER}>`,
      to: process.env.RECIPIENT_EMAIL ?? process.env.GMAIL_USER,
      subject: `📚 طلب تسجيل جديد — ${name}`,
      html: htmlBody,
    });

    return res.status(200).json({ success: true, message: "تم إرسال طلبك بنجاح" });
  } catch (err) {
    console.error("Email send error:", err);
    return res.status(500).json({ success: false, message: "حدث خطأ أثناء الإرسال، يرجى المحاولة مرة أخرى" });
  }
});

export default router;
