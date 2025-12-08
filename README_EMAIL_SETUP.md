# Email Setup Instructions

All form submissions are configured to send emails to: **zanand1828@gmail.com**

## Setup Options

### Option 1: Formspree (Recommended - Easiest)

1. Go to [Formspree.io](https://formspree.io) and create a free account
2. Create a new form
3. Set the recipient email to: `zanand1828@gmail.com`
4. Copy your Form ID
5. Add to your `.env` file:
   ```
   REACT_APP_FORMSPREE_ID=your_formspree_form_id
   ```

### Option 2: EmailJS (Alternative)

1. Go to [EmailJS.com](https://www.emailjs.com) and create a free account
2. Create an email service
3. Create an email template with recipient: `zanand1828@gmail.com`
4. Get your Service ID, Template ID, and Public Key
5. Add to your `.env` file:
   ```
   REACT_APP_EMAILJS_SERVICE_ID=your_service_id
   REACT_APP_EMAILJS_TEMPLATE_ID=your_template_id
   REACT_APP_EMAILJS_PUBLIC_KEY=your_public_key
   ```
6. Install EmailJS:
   ```bash
   npm install @emailjs/browser
   ```
7. Update `src/utils/emailService.js` to uncomment EmailJS code

### Option 3: Backend API (Custom)

1. Create a backend API endpoint that accepts POST requests
2. Configure the endpoint to send emails to `zanand1828@gmail.com`
3. Add to your `.env` file:
   ```
   REACT_APP_EMAIL_API_URL=https://your-api-endpoint.com/send-email
   ```

## Forms Configured

- **Book Demo Form** (`BookDemoForm.jsx`) - Sends demo booking requests
- **Contact Form** (`ContactFormSection.jsx`) - Sends contact inquiries

Both forms automatically send all submissions to: **zanand1828@gmail.com**

## Testing

After setup, test the forms to ensure emails are being sent correctly to `zanand1828@gmail.com`.


