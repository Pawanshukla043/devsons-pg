/**
 * Google Apps Script: Email Template & Sender
 * Sends confirmation email from ps0871249@gmail.com
 */

const PG_CONTACT_NUMBER = '+91 8200673143';
const PG_SENDER_EMAIL = 'ps0871249@gmail.com';
const PG_MAPS_LINK = 'https://maps.app.goo.gl/kT7Y8XR5ZSjLfrKP9';

function sendBookingConfirmationEmail(data) {
  const recipient = data.email;
  const fullName = data.fullName || 'Guest';
  const roomType = data.roomType || 'PG Room';
  const moveInDate = data.moveInDate || 'Not specified';

  const subject = "Thank You for Booking Your Bed at Dev Son's PG, Ahmedabad";

  const plainBody =
    `Hello ${fullName},\n\n` +
    `Thank you for your interest in Dev Son's PG (Gota / Sola / Chanakyapuri, Ahmedabad)!\n\n` +
    `We have received your bed booking request with the following details:\n` +
    `- Room Type: ${roomType}\n` +
    `- Expected Move-in Date: ${moveInDate}\n\n` +
    `Our team will contact you shortly. For immediate assistance or room availability, please call or WhatsApp us at ${PG_CONTACT_NUMBER}.\n\n` +
    `Location: ${PG_MAPS_LINK}\n\n` +
    `Best regards,\n` +
    `Dev Son's PG\n` +
    `Contact: ${PG_CONTACT_NUMBER}\n` +
    `Email: ${PG_SENDER_EMAIL}`;

  const htmlBody = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 10px; overflow: hidden;">
      <div style="background-color: #1d4ed8; color: #ffffff; padding: 20px 24px;">
        <h2 style="margin: 0;">Dev Son's PG, Ahmedabad</h2>
        <p style="margin: 4px 0 0; font-size: 14px;">Gota • Sola Bhagvat • Chanakyapuri</p>
      </div>
      <div style="padding: 24px; color: #0f172a; line-height: 1.6;">
        <p>Hello <strong>${escapeHtml(fullName)}</strong>,</p>
        <p>Thank you for submitting your bed booking request at <strong>Dev Son's PG</strong>!</p>
        <table style="width: 100%; border-collapse: collapse; margin: 16px 0; background: #f8fafc;">
          <tr>
            <td style="padding: 10px; border: 1px solid #e2e8f0;"><strong>Room Type</strong></td>
            <td style="padding: 10px; border: 1px solid #e2e8f0;">${escapeHtml(roomType)}</td>
          </tr>
          <tr>
            <td style="padding: 10px; border: 1px solid #e2e8f0;"><strong>Expected Move-in Date</strong></td>
            <td style="padding: 10px; border: 1px solid #e2e8f0;">${escapeHtml(moveInDate)}</td>
          </tr>
        </table>
        <p>For quick confirmation or any questions, feel free to call or WhatsApp us directly:</p>
        <p style="font-size: 16px;"><strong>📞 Contact Number: <a href="tel:+918200673143" style="color: #1d4ed8;">${PG_CONTACT_NUMBER}</a></strong></p>
        <p><a href="${PG_MAPS_LINK}" style="display: inline-block; background: #1d4ed8; color: #ffffff; padding: 10px 18px; text-decoration: none; border-radius: 6px;">View PG on Google Maps</a></p>
        <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 20px 0;" />
        <p style="font-size: 13px; color: #475569; margin: 0;">Warm regards,<br/><strong>Dev Son's PG</strong><br/>Email: ${PG_SENDER_EMAIL} | Phone: ${PG_CONTACT_NUMBER}</p>
      </div>
    </div>
  `;

  MailApp.sendEmail({
    to: recipient,
    subject: subject,
    body: plainBody,
    htmlBody: htmlBody,
    replyTo: PG_SENDER_EMAIL,
    name: "Dev Son's PG"
  });
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
