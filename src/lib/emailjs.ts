import emailjs from "@emailjs/browser";

// EmailJS Configuration
// You can provide these in your .env file:
// VITE_EMAILJS_SERVICE_ID=your_service_id
// VITE_EMAILJS_TEMPLATE_ID=your_template_id
// VITE_EMAILJS_PUBLIC_KEY=your_public_key

export const EMAILJS_CONFIG = {
  serviceId: (import.meta.env["VITE_EMAILJS_SERVICE_ID"] as string) || "service_q8stdwz",
  templateId: (import.meta.env["VITE_EMAILJS_TEMPLATE_ID"] as string) || "template_xocy743",
  publicKey: (import.meta.env["VITE_EMAILJS_PUBLIC_KEY"] as string) || "2UTtbWSO5Q2Hn6V8tI",
  toEmail: (import.meta.env["VITE_EMAILJS_TO_EMAIL"] as string) || "mohamedkhaled74222310@gmail.com",
};

export interface ContactFormData {
  name: string;
  email: string;
  company?: string;
  service?: string;
  message: string;
}

export async function sendContactEmail(data: ContactFormData): Promise<{ success: boolean; error?: string }> {
  try {
    const templateParams = {
      from_name: data.name,
      reply_to: data.email,
      from_email: data.email,
      to_email: EMAILJS_CONFIG.toEmail,
      to_name: "DevAura Tech",
      company: data.company || "Not specified",
      service: data.service || "General Inquiry",
      message: data.message,
      submitted_at: new Date().toLocaleString("en-US", { timeZone: "Africa/Cairo" }),
    };

    const response = await emailjs.send(
      EMAILJS_CONFIG.serviceId,
      EMAILJS_CONFIG.templateId,
      templateParams,
      EMAILJS_CONFIG.publicKey,
    );

    if (response.status === 200) {
      return { success: true };
    }
    return { success: false, error: response.text || "Failed to send email" };
  } catch (err: unknown) {
    const errorMessage = err instanceof Error ? err.message : (err as { text?: string })?.text || "An unexpected error occurred while sending.";
    console.error("EmailJS send error:", err);
    return { success: false, error: errorMessage };
  }
}
