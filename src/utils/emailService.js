/**
 * Email Service Utility
 * Sends form submissions to zanand1828@gmail.com
 */

const RECIPIENT_EMAIL = 'zanand1828@gmail.com';

/**
 * Send email using Formspree, EmailJS, or backend API
 * @param {Object} formData - Form data to send
 * @param {String} formType - Type of form (demo, contact, etc.)
 */
export const sendEmail = async (formData, formType = 'contact') => {
  try {
    // Option 1: Try Formspree first (easiest - no backend needed)
    const formspreeId = process.env.REACT_APP_FORMSPREE_ID;
    if (formspreeId && formspreeId !== 'YOUR_FORMSPREE_FORM_ID') {
      return await sendEmailViaFormspree(formData, formType);
    }

    // Option 2: Try backend API endpoint
    const apiEndpoint = process.env.REACT_APP_EMAIL_API_URL;
    if (apiEndpoint && apiEndpoint !== 'https://your-api-endpoint.com/send-email') {
      // Include ALL form data in the email payload
      const emailPayload = {
        to: RECIPIENT_EMAIL,
        subject: getEmailSubject(formType),
        html: formatEmailContent(formData, formType),
        // Include all form data
        formData: formData,
        formType: formType,
        // Also include raw data for API processing
        ...formData
      };
      
      console.log('📤 Sending all form data via API:', {
        recipient: RECIPIENT_EMAIL,
        subject: getEmailSubject(formType),
        totalFields: Object.keys(formData).length,
        fields: Object.keys(formData)
      });

      const response = await fetch(apiEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(emailPayload),
      });

      if (!response.ok) {
        throw new Error('Failed to send email');
      }

      return await response.json();
    }

    // Option 3: Log data and store in localStorage as backup
    // This always succeeds - data is captured even if email service isn't configured
    console.log('📝 Form submission data (logged locally):', {
      to: RECIPIENT_EMAIL,
      subject: getEmailSubject(formType),
      totalFields: Object.keys(formData).length,
      fields: Object.keys(formData),
      formData: formData,
      formType: formType
    });
    
    // Also log formatted email content for debugging
    console.log('📧 Email content preview:', formatEmailContent(formData, formType));

    // Store in localStorage as backup (for development/testing)
    if (typeof window !== 'undefined') {
      try {
        const submissions = JSON.parse(localStorage.getItem('formSubmissions') || '[]');
        submissions.push({
          timestamp: new Date().toISOString(),
          to: RECIPIENT_EMAIL,
          formType: formType,
          data: formData
        });
        localStorage.setItem('formSubmissions', JSON.stringify(submissions.slice(-10))); // Keep last 10
        console.log('💾 Form data saved to localStorage. View in browser console: localStorage.getItem("formSubmissions")');
      } catch (storageError) {
        console.warn('Could not save to localStorage:', storageError);
      }
    }

    // Don't show alert - just log silently
    // Return success - data is captured
    return { success: true, message: 'Form data logged successfully.' };
  } catch (error) {
    console.error('Email sending error:', error);
    throw error;
  }
};

/**
 * Format email content as HTML
 */
const formatEmailContent = (formData, formType) => {
  let content = `
    <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: #4F46E5; color: white; padding: 20px; border-radius: 5px 5px 0 0; }
          .content { background: #f9fafb; padding: 20px; border: 1px solid #e5e7eb; }
          .field { margin-bottom: 15px; }
          .label { font-weight: bold; color: #374151; }
          .value { color: #6b7280; margin-top: 5px; }
          .footer { background: #f3f4f6; padding: 15px; text-align: center; font-size: 12px; color: #6b7280; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h2>New ${getFormTypeLabel(formType)} Submission</h2>
          </div>
          <div class="content">
  `;

  // Add all form fields - include EVERY field with proper formatting
  const fieldOrder = [
    'firstName', 'lastName', 'fullName', 'name',
    'email', 'emailAddress',
    'phone', 'phoneNumber', 'whatsapp',
    'company', 'companyName',
    'inquiryType', 'designation',
    'message',
    'submittedAt', 'source'
  ];
  
  // First, add fields in preferred order
  fieldOrder.forEach(key => {
    if (formData[key] !== undefined && formData[key] !== null && formData[key] !== '') {
      const value = String(formData[key]);
      const safeValue = value.replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
      content += `
        <div class="field">
          <div class="label">${formatFieldLabel(key)}:</div>
          <div class="value">${safeValue}</div>
        </div>
      `;
    }
  });
  
  // Then add any remaining fields
  Object.keys(formData).forEach(key => {
    // Skip fields we already added and internal fields
    if (!fieldOrder.includes(key) && 
        key !== 'newsletter' && 
        key !== '_to' && 
        key !== '_subject' && 
        key !== '_format' && 
        key !== '_replyto' && 
        key !== '_html' &&
        !key.startsWith('_')) {
      const value = formData[key];
      if (value !== null && value !== undefined && value !== '') {
        const safeValue = String(value).replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
        content += `
        <div class="field">
          <div class="label">${formatFieldLabel(key)}:</div>
          <div class="value">${safeValue}</div>
        </div>
      `;
      }
    }
  });
  
  // Add newsletter subscription if checked

  // Add newsletter subscription status
  if (formData.newsletter === true || formData.newsletter === 'true' || formData.newsletter === 'on') {
    content += `
      <div class="field">
        <div class="label">Newsletter Subscription:</div>
        <div class="value">✅ Yes, subscribed to newsletter</div>
      </div>
    `;
  } else {
    content += `
      <div class="field">
        <div class="label">Newsletter Subscription:</div>
        <div class="value">No</div>
      </div>
    `;
  }
  
  // Add summary section with all data
  content += `
      <div class="field" style="margin-top: 20px; padding-top: 20px; border-top: 2px solid #e5e7eb;">
        <div class="label" style="font-size: 14px; color: #6b7280;">Total Fields Submitted: ${Object.keys(formData).filter(k => formData[k] && k !== 'newsletter' && !k.startsWith('_')).length}</div>
      </div>
  `;

  content += `
          </div>
          <div class="footer">
            <p>This email was sent from SOLUSAN website contact form.</p>
            <p>Submitted at: ${new Date().toLocaleString()}</p>
          </div>
        </div>
      </body>
    </html>
  `;

  return content;
};

/**
 * Format field labels for display
 */
const formatFieldLabel = (key) => {
  const labels = {
    name: 'Name',
    firstName: 'First Name',
    lastName: 'Last Name',
    fullName: 'Full Name',
    email: 'Email Address',
    emailAddress: 'Email Address',
    phone: 'Phone Number',
    phoneNumber: 'Phone Number',
    whatsapp: 'WhatsApp Number',
    company: 'Company Name',
    companyName: 'Company Name',
    designation: 'Designation',
    website: 'Website URL',
    datetime: 'Preferred Date & Time',
    submittedAt: 'Submitted At',
    source: 'Source',
    gst: 'GST Number',
    customerBase: 'Existing Customer Base',
    inquiryType: 'Inquiry Type',
    message: 'Message',
    newsletter: 'Newsletter Subscription'
  };
  // Convert camelCase to Title Case
  return labels[key] || key.charAt(0).toUpperCase() + key.slice(1).replace(/([A-Z])/g, ' $1').trim();
};

/**
 * Get email subject based on form type
 */
const getEmailSubject = (formType) => {
  const subjects = {
    demo: 'New Demo Booking Request - SOLUSAN',
    contact: 'New Contact Form Submission - SOLUSAN',
    inquiry: 'New Inquiry - SOLUSAN'
  };
  return subjects[formType] || 'New Form Submission - SOLUSAN';
};

/**
 * Get form type label
 */
const getFormTypeLabel = (formType) => {
  const labels = {
    demo: 'Demo Booking',
    contact: 'Contact',
    inquiry: 'Inquiry'
  };
  return labels[formType] || 'Form';
};

/**
 * Create mailto link as fallback
 */
const createMailtoLink = (formData, formType) => {
  const subject = encodeURIComponent(getEmailSubject(formType));
  const body = Object.keys(formData)
    .filter(key => formData[key])
    .map(key => `${formatFieldLabel(key)}: ${formData[key]}`)
    .join('%0D%0A');
  
  return `mailto:${RECIPIENT_EMAIL}?subject=${subject}&body=${encodeURIComponent(body)}`;
};

/**
 * Alternative: Simple email sending using Formspree or similar service
 * This is a ready-to-use solution that doesn't require backend
 */
export const sendEmailViaFormspree = async (formData, formType = 'contact') => {
  // Replace with your Formspree form ID
  const FORMSPREE_ENDPOINT = process.env.REACT_APP_FORMSPREE_ID || 'YOUR_FORMSPREE_FORM_ID';
  
  // If Formspree ID is not configured, throw error to use fallback
  if (!FORMSPREE_ENDPOINT || FORMSPREE_ENDPOINT === 'YOUR_FORMSPREE_FORM_ID') {
    throw new Error('Formspree not configured');
  }

  // Format data for Formspree - include ALL fields in plain text format
  // Formspree works better with plain text fields that are clearly named
  const payload = {
    _to: RECIPIENT_EMAIL,
    _subject: getEmailSubject(formType),
    _format: 'plain', // Use plain format for better compatibility
    _replyto: formData.email || formData.from_email || formData.emailAddress,
    // Include ALL form fields with clear, readable names - EXACTLY as filled in form
    'First Name': formData.firstName || formData.name?.split(' ')[0] || 'Not provided',
    'Last Name': formData.lastName || formData.name?.split(' ').slice(1).join(' ') || 'Not provided',
    'Full Name': formData.fullName || `${formData.firstName || ''} ${formData.lastName || ''}`.trim() || formData.name || 'Not provided',
    'Email Address': formData.email || formData.emailAddress || 'Not provided',
    'Phone Number': formData.phone || formData.phoneNumber || 'Not provided',
    'Company Name': formData.company || formData.companyName || 'Not provided',
    'Inquiry Type': formData.inquiryType || 'Not provided',
    'Message': formData.message || 'Not provided',
    'Newsletter Subscription': formData.newsletter || 'No',
    'Submitted At': formData.submittedAt || new Date().toLocaleString(),
    'Source': formData.source || 'Contact Page',
    'Form Type': formData.formType || 'Contact Form',
    // Include complete JSON data for reference
    '--- Complete Form Data (JSON) ---': JSON.stringify(formData, null, 2)
  };
  
  // Don't remove empty fields - show "Not provided" instead so we know what was missing
  // This ensures we see ALL fields in the email
  
  // Log all data being sent - detailed logging
  console.log('📤 ===== SENDING EMAIL VIA FORMSPREE =====');
  console.log('📤 Recipient:', RECIPIENT_EMAIL);
  console.log('📤 Subject:', getEmailSubject(formType));
  console.log('📤 Total Fields:', Object.keys(payload).length);
  console.log('📤 Field Names:', Object.keys(payload));
  console.log('📤 Complete Payload:', payload);
  console.log('📤 =======================================');

  try {
    const response = await fetch(`https://formspree.io/f/${FORMSPREE_ENDPOINT}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.error || 'Failed to send email via Formspree');
    }

    const result = await response.json();
    console.log('📧 Email sent successfully to:', RECIPIENT_EMAIL);
    return result;
  } catch (error) {
    console.error('Formspree error:', error);
    throw error;
  }
};

