interface ContactDetails {
  name: string;
  email: string;
  phone: string;
  message?: string;
}

interface PropertySummary {
  title: string;
  price: number;
  location: string;
  url: string;
}

const wrapper = (inner: string) => `
  <div style="font-family: Arial, sans-serif; max-width: 560px; margin: 0 auto; padding: 24px; border: 1px solid #e5e7eb; border-radius: 8px; color: #111827;">
    ${inner}
  </div>`;

/** Sent to the agent when a visitor submits the "Contact Agent" inquiry form. */
export function agentInquiryEmail(contact: ContactDetails, property: PropertySummary) {
  return wrapper(`
    <h2 style="color: #1d4ed8;">New Inquiry: ${property.title}</h2>
    <p><strong>Property:</strong> ${property.title} — $${property.price.toLocaleString()} — ${property.location}</p>
    <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 16px 0;" />
    <p><strong>Name:</strong> ${contact.name}</p>
    <p><strong>Email:</strong> ${contact.email}</p>
    <p><strong>Phone:</strong> ${contact.phone}</p>
    <p><strong>Message:</strong></p>
    <p style="background: #f9fafb; padding: 12px; border-radius: 6px;">${contact.message}</p>
    <a href="${property.url}" style="display:inline-block; margin-top:16px; background:#2563eb; color:white; padding:10px 18px; border-radius:6px; text-decoration:none;">View Property</a>
  `);
}

/** Sent to the visitor confirming their inquiry was received. */
export function visitorInquiryConfirmationEmail(
  contact: ContactDetails,
  property: PropertySummary
) {
  return wrapper(`
    <h2 style="color: #1d4ed8;">Thanks, ${contact.name}!</h2>
    <p>We've received your inquiry about <strong>${property.title}</strong> and an agent will reach out to you shortly at ${contact.phone} or ${contact.email}.</p>
    <p><strong>Your message:</strong></p>
    <p style="background: #f9fafb; padding: 12px; border-radius: 6px;">${contact.message}</p>
    <a href="${property.url}" style="display:inline-block; margin-top:16px; background:#2563eb; color:white; padding:10px 18px; border-radius:6px; text-decoration:none;">View Property Again</a>
  `);
}

/** Sent to the agent when a visitor completes the OTP-verified lead popup. */
export function agentLeadEmail(contact: ContactDetails, property: PropertySummary) {
  return wrapper(`
    <h2 style="color: #d97706;">New Verified Lead: ${property.title}</h2>
    <p style="color:#16a34a; font-weight:bold;">✓ Phone number verified via OTP</p>
    <p><strong>Property:</strong> ${property.title} — $${property.price.toLocaleString()} — ${property.location}</p>
    <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 16px 0;" />
    <p><strong>Name:</strong> ${contact.name}</p>
    <p><strong>Email:</strong> ${contact.email}</p>
    <p><strong>Phone:</strong> ${contact.phone}</p>
    <a href="${property.url}" style="display:inline-block; margin-top:16px; background:#d97706; color:white; padding:10px 18px; border-radius:6px; text-decoration:none;">View Property</a>
  `);
}

/** Sent to the visitor confirming their verified lead was captured. */
export function visitorLeadConfirmationEmail(
  contact: ContactDetails,
  property: PropertySummary
) {
  return wrapper(`
    <h2 style="color: #d97706;">Thanks, ${contact.name}!</h2>
    <p>Your details for <strong>${property.title}</strong> have been received and verified. An agent will be in touch soon.</p>
    <a href="${property.url}" style="display:inline-block; margin-top:16px; background:#d97706; color:white; padding:10px 18px; border-radius:6px; text-decoration:none;">View Property Again</a>
  `);
}
