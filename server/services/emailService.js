import nodemailer from 'nodemailer';

// Create a transporter using environment variables
const createTransporter = () => {
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: parseInt(process.env.SMTP_PORT || '587'),
    secure: process.env.SMTP_PORT === '465', // true for 465, false for other ports
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });
};

/**
 * Send an email notification to the Admin with inquiry details
 */
export const sendAdminNotification = async (inquiry) => {
  const transporter = createTransporter();
  const adminEmail = process.env.ADMIN_EMAIL;

  const mailOptions = {
    from: `"Construction ERP Alerts" <${process.env.SMTP_USER}>`,
    to: adminEmail,
    subject: `🚨 New Demo Request: ${inquiry.company}`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e2e8f0; border-radius: 8px; background-color: #f8fafc;">
        <h2 style="color: #4f46e5; border-bottom: 2px solid #e2e8f0; padding-bottom: 10px;">New Demo Request Received</h2>
        <p>A new visitor has requested a walkthrough for Construction ERP. Here are the details:</p>
        <table style="width: 100%; border-collapse: collapse; margin-top: 15px;">
          <tr>
            <td style="padding: 8px 0; font-weight: bold; border-bottom: 1px solid #edf2f7; width: 30%;">Full Name:</td>
            <td style="padding: 8px 0; border-bottom: 1px solid #edf2f7;">${inquiry.fullName}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-weight: bold; border-bottom: 1px solid #edf2f7;">Work Email:</td>
            <td style="padding: 8px 0; border-bottom: 1px solid #edf2f7;"><a href="mailto:${inquiry.email}">${inquiry.email}</a></td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-weight: bold; border-bottom: 1px solid #edf2f7;">Phone Number:</td>
            <td style="padding: 8px 0; border-bottom: 1px solid #edf2f7;">${inquiry.phone}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-weight: bold; border-bottom: 1px solid #edf2f7;">Company:</td>
            <td style="padding: 8px 0; border-bottom: 1px solid #edf2f7;">${inquiry.company}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-weight: bold; border-bottom: 1px solid #edf2f7;">Active Sites:</td>
            <td style="padding: 8px 0; border-bottom: 1px solid #edf2f7;">${inquiry.employeeCount}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-weight: bold; border-bottom: 1px solid #edf2f7;">Submitted At:</td>
            <td style="padding: 8px 0; border-bottom: 1px solid #edf2f7;">${new Date(inquiry.createdAt).toLocaleString()}</td>
          </tr>
        </table>
        <div style="margin-top: 25px; padding-top: 15px; border-top: 2px solid #e2e8f0; font-size: 12px; color: #64748b;">
          This is an automated notification from your Construction ERP website backend.
        </div>
      </div>
    `,
  };

  await transporter.sendMail(mailOptions);
};

/**
 * Send an auto-reply confirmation email to the user who filled the form
 */
export const sendUserAutoReply = async (inquiry) => {
  const transporter = createTransporter();

  const mailOptions = {
    from: `"Construction ERP" <${process.env.SMTP_USER}>`,
    to: inquiry.email,
    subject: `Thank you for your interest in Construction ERP!`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 25px; border: 1px solid #e2e8f0; border-radius: 12px; background-color: #ffffff; color: #1e293b;">
        <div style="text-align: center; margin-bottom: 20px;">
          <span style="display: inline-block; padding: 10px; border-radius: 10px; background-color: #eef2ff; color: #4f46e5; font-size: 24px; font-weight: bold;">
            Construction<span style="color: #6366f1;">ERP</span>
          </span>
        </div>
        <h2 style="color: #0f172a; margin-top: 0; text-align: center;">Let's get your walkthrough scheduled</h2>
        <p>Hi ${inquiry.fullName},</p>
        <p>Thank you for requesting a demo of <strong>Construction ERP</strong>! We've received your request and details for <strong>${inquiry.company}</strong>.</p>
        <p>A member of our product engineering and sales team will reach out to you within the next 24 hours (Monday to Friday) to set up your 20-minute product walkthrough.</p>
        
        <div style="margin: 25px 0; padding: 15px; border-left: 4px solid #14b8a6; background-color: #f0fdfa; border-radius: 4px;">
          <h4 style="margin: 0 0 5px 0; color: #0f766e;">What to expect in the call:</h4>
          <ul style="margin: 0; padding-left: 20px; font-size: 14px; line-height: 1.5;">
            <li>A quick analysis of how you track project schedules & RFIs.</li>
            <li>How to sync site supervisor logs with back-office Tally or SAP.</li>
            <li>A live walkthrough of our Materials inventory auto-reorder system.</li>
          </ul>
        </div>
        
        <p>If you have any urgent questions, feel free to reply directly to this email or call us at +91 84465 44495.</p>
        <p style="margin-top: 30px;">Best regards,<br/><strong>The Construction ERP Team</strong></p>
        
        <div style="margin-top: 35px; padding-top: 15px; border-top: 1px solid #edf2f7; font-size: 11px; text-align: center; color: #94a3b8;">
          © 2026 Construction ERP · Pune, India.
        </div>
      </div>
    `,
  };

  await transporter.sendMail(mailOptions);
};
