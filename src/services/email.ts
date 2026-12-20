import emailjs from "@emailjs/browser";

type ContactEmailParams = {
    name: string;
    email: string;
    subject: string;
    message: string;
};

// EmailJSのキーはビルド時にGitHub Secrets経由で注入される(.envはコミットしない)
// ローカルでは.env(.env.local)から、公開ビルドでは deploy.yml のenvブロックから渡る
const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID as string;
const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID as string;
const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY as string;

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
