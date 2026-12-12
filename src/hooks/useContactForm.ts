import { useState } from "react";
import { sendContactEmail } from "../services/email";

type FormErrors = {
    name: string;
    email: string;
    subject: string;
    message: string;
};

type SubmitStatus = "idle" | "success" | "error";

export function useContactForm() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [subject, setSubject] = useState("");
    const [message, setMessage] = useState("");

    const [errors, setErrors] = useState<FormErrors>({
        name: "",
        email: "",
        subject: "",
        message: "",
    });

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState<SubmitStatus>("idle");

    const validateForm = () => {
        const newErrors: FormErrors = {
            name: "",
            email: "",
            subject: "",
            message: "",
        };

        if (!name.trim()) {
            newErrors.name = "お名前を入力してください。";
        }

        if (!email.trim()) {
            newErrors.email = "メールアドレスを入力してください。";
        } else if (!/\S+@\S+\.\S+/.test(email)) {
            newErrors.email = "正しいメールアドレスを入力してください。";
        }

        if (!subject.trim()) {
            newErrors.subject = "件名を入力してください。";
        }

        if (!message.trim()) {
            newErrors.message = "お問い合わせ内容を入力してください。";
        } else if (message.trim().length < 10) {
            // 10文字未満は文字数不足として送信させない(プレースホルダの表記と対応)
            newErrors.message = "お問い合わせ内容が短いです。10文字以上でご入力ください。";
        }

        setErrors(newErrors);

        return !newErrors.name && !newErrors.email && !newErrors.subject && !newErrors.message;
    };

    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        setSubmitStatus("idle");

        const isValid = validateForm();

        if (!isValid) {
            return;
        }

        setIsSubmitting(true);

        try {
            await sendContactEmail({
                name,
                email,
                subject,
                message,
            });

            setSubmitStatus("success");

            setName("");
            setEmail("");
            setSubject("");
            setMessage("");
            setErrors({
                name: "",
                email: "",
                subject: "",
                message: "",
            });
        } catch (error) {
            console.error(error);
            setSubmitStatus("error");
        } finally {
            setIsSubmitting(false);
        }
    };

    return {
        name,
        email,
        subject,
        message,
        errors,
        isSubmitting,
        submitStatus,
        setName,
        setEmail,
        setSubject,
        setMessage,
        handleSubmit,
    };
}
