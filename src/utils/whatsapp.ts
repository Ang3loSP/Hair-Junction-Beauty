import { salon } from "../data/salon";

export interface AppointmentDetails {
  name: string;
  service: string;
  date: string;
  time: string;
  notes?: string;
}

export interface WhatsAppResult {
  url: string | null;
  message: string;
}

export function formatAppointmentMessage(details: AppointmentDetails): string {
  let message =
    `Hi ${salon.name}! 👋 I'd like to request an appointment:\n` +
    `• Name: ${details.name}\n` +
    `• Service: ${details.service}\n` +
    `• Preferred Day: ${details.date} (${details.time})`;

  if (details.notes?.trim()) {
    message += `\n• Notes: ${details.notes.trim()}`;
  }

  message += `\n\nSent via your website.`;
  return message;
}

export function buildWhatsAppLink(details: AppointmentDetails): WhatsAppResult {
  const message = formatAppointmentMessage(details);
  const number = salon.whatsappNumber.replace(/\D/g, "");

  if (!number) {
    return { url: null, message };
  }

  return {
    url: `https://wa.me/${number}?text=${encodeURIComponent(message)}`,
    message,
  };
}

export async function copyToClipboard(text: string): Promise<void> {
  if (typeof navigator !== "undefined" && navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
    return;
  }

  const ta = document.createElement("textarea");
  ta.value = text;
  ta.style.position = "absolute";
  ta.style.left = "-9999px";
  document.body.appendChild(ta);
  ta.focus();
  ta.select();
  try {
    document.execCommand("copy");
  } catch {
    throw new Error("Failed to copy to clipboard");
  } finally {
    document.body.removeChild(ta);
  }
}
