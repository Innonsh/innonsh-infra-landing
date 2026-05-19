import ContactInquiry from '../models/ContactInquiry.js';
import validator from 'validator';
import { sendAdminNotification, sendUserAutoReply } from '../services/emailService.js';

export const createContactInquiry = async (req, res) => {
  try {
    let { fullName, email, phone, company, employeeCount } = req.body;

    // 1. Validation & Sanitization
    if (!fullName || !email || !phone || !company || !employeeCount) {
      return res.status(400).json({
        success: false,
        message: 'All fields (Full Name, Email, Phone, Company, Active Sites) are required.',
      });
    }

    // Trim whitespace
    fullName = validator.trim(fullName);
    email = validator.trim(email).toLowerCase();
    phone = validator.trim(phone);
    company = validator.trim(company);
    employeeCount = validator.trim(employeeCount);

    // Escape basic html tags to prevent XSS/injection
    fullName = validator.escape(fullName);
    company = validator.escape(company);
    phone = validator.escape(phone);

    // Validate email format
    if (!validator.isEmail(email)) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a valid email address.',
      });
    }

    // Validate phone number format (basic format check)
    if (!validator.isMobilePhone(phone, 'any', { strictMode: false })) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a valid phone number.',
      });
    }

    // 2. Save inquiry to MongoDB
    const inquiry = await ContactInquiry.create({
      fullName,
      email,
      phone,
      company,
      employeeCount,
    });

    // 3. Send Email Notifications (Asynchronous / non-blocking)
    // We run email sends in background. If they fail, we log the error but still return success to the user
    // because the inquiry is already successfully saved in the database.
    try {
      // Send admin alert
      await sendAdminNotification(inquiry);
      // Send user confirmation
      await sendUserAutoReply(inquiry);
    } catch (emailError) {
      console.error('Email notification failed to send:', emailError);
      // Do not crash or return error to user; the DB record exists.
    }

    return res.status(201).json({
      success: true,
      message: 'Your demo request has been received. Our team will contact you shortly!',
      data: inquiry,
    });
  } catch (error) {
    console.error('Error handling contact inquiry:', error);
    return res.status(500).json({
      success: false,
      message: 'Server error. Please try again later.',
    });
  }
};
