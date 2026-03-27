import emailjs from '@emailjs/browser';

interface EmailData {
    to_email: string;
    name: string;
    email: string;
    phone: string;
    company: string;
    message: string;
    title: string;
}

export const sendEmail = async (data: EmailData, templateId?: string) => {
    return emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        templateId || import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        data as unknown as Record<string, unknown>,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
    );
};
