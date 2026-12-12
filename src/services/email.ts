import emailjs from "@emailjs/browser";

type ContactEmailParams = {
    name: string;
    email: string;
    subject: string;
    message: string;
};

const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

export async function sendContactEmail({
    name,
    email,
    subject,
    message,
}: ContactEmailParams) {
    if (!serviceId || !templateId || !publicKey) {
        throw new Error("EmailJSの環境変数が設定されていません。");
    }

    const templateParams = {
        from_name: name,
        from_email: email,
        subject,
        message,
    };

    return emailjs.send(serviceId, templateId, templateParams, publicKey);
}
