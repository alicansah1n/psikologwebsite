type EmailJsConfig = {
  serviceId: string;
  publicKey: string;
  testTemplateId: string;
  contactTemplateId: string;
};

export class EmailJsNotConfiguredError extends Error {
  constructor() {
    super(
      "E-posta servisi yapılandırılmamış. .env dosyasında EmailJS değişkenlerini tanımlayın."
    );
    this.name = "EmailJsNotConfiguredError";
  }
}

export function getEmailJsErrorMessage(err: unknown): string {
  const response = (err as { status?: number; text?: string }) ?? {};
  const status = response.status;
  const text = response.text ?? "";

  if (status === 412 && text.includes("insufficient authentication scopes")) {
    return "Gmail bağlantısının izinleri eksik. EmailJS panelinde Gmail servisini yeniden bağlayın.";
  }

  if (status === 412) {
    return "E-posta servisi yapılandırması hatalı. EmailJS Gmail bağlantısını kontrol edin.";
  }

  if (status === 403) {
    return "EmailJS erişim reddedildi. Public Key ve template ayarlarını kontrol edin.";
  }

  if (err instanceof EmailJsNotConfiguredError) {
    return "E-posta servisi henüz yapılandırılmamış.";
  }

  return "Mesaj gönderilirken bir sorun oluştu. Lütfen tekrar deneyin.";
}

function getConfig(): EmailJsConfig | null {
  // Vite only inlines VITE_* when accessed directly on import.meta.env
  const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
  const testTemplateId =
    import.meta.env.VITE_EMAILJS_TEST_TEMPLATE_ID ||
    import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
  const contactTemplateId = import.meta.env.VITE_EMAILJS_CONTACT_TEMPLATE_ID;

  if (!serviceId || !publicKey || !testTemplateId || !contactTemplateId) {
    return null;
  }

  return { serviceId, publicKey, testTemplateId, contactTemplateId };
}

export function isEmailJsConfigured(): boolean {
  return getConfig() !== null;
}

export function validateContactFields(data: {
  name: string;
  phone: string;
  email: string;
  message?: string;
}): string | null {
  if (data.name.trim().length < 2) return "Adınızı girin.";
  if (!/^\S+@\S+\.\S+$/.test(data.email.trim())) return "Geçerli bir e-posta girin.";
  if (data.phone.replace(/\D/g, "").length < 10) return "Geçerli bir telefon girin.";
  if (data.message !== undefined && data.message.trim().length < 5) {
    return "Mesajınızı yazın.";
  }
  return null;
}

async function sendEmail(
  templateId: string,
  templateParams: Record<string, string>
): Promise<void> {
  if (typeof window === "undefined") {
    throw new EmailJsNotConfiguredError();
  }

  const config = getConfig();
  if (!config) throw new EmailJsNotConfiguredError();

  const emailjs = (await import("@emailjs/browser")).default;
  await emailjs.send(config.serviceId, templateId, templateParams, {
    publicKey: config.publicKey,
  });
}

export async function sendTestResultEmail(params: {
  testTitle: string;
  name: string;
  phone: string;
  email: string;
  answers: string;
  total: number;
  band: string;
}): Promise<void> {
  const config = getConfig();
  if (!config) throw new EmailJsNotConfiguredError();

  await sendEmail(config.testTemplateId, {
    form_type: "Psikolojik Test Sonucu",
    test_title: params.testTitle,
    name: params.name.trim(),
    phone: params.phone.trim(),
    email: params.email.trim(),
    reply_to: params.email.trim(),
    answers: params.answers,
    total: String(params.total),
    band: params.band,
  });
}

export async function sendContactEmail(params: {
  name: string;
  phone: string;
  email: string;
  topic: string;
  message: string;
}): Promise<void> {
  const config = getConfig();
  if (!config) throw new EmailJsNotConfiguredError();

  await sendEmail(config.contactTemplateId, {
    form_type: "İletişim / Randevu Talebi",
    name: params.name.trim(),
    phone: params.phone.trim(),
    email: params.email.trim(),
    reply_to: params.email.trim(),
    topic: params.topic.trim(),
    message: params.message.trim(),
  });
}
