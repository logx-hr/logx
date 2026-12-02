"use client"
import {useTranslations} from "next-intl";
import {useState} from "react";
import emailjs from '@emailjs/browser';
import styles from "../Contact.module.css";

const emptyForm = {
    name: '',
    email: '',
    number: '',
    company: '',
    message: ''
};

const ContactUsSection = () => {
    const t = useTranslations();
    const [formData, setFormData] = useState(emptyForm);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [responseMessage, setResponseMessage] = useState('');
    const [responseType, setResponseType] = useState(''); // 'success' or 'error'

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setResponseMessage('');

        try {
            // EmailJS configuration
            const serviceId = 'service_1bilyoo';
            const templateId = 'template_uxt7ny9';
            const publicKey = 'e2TEgDYZKVvQo6PXZ';

            const templateParams = {
                from_name: formData.name,
                from_email: formData.email,
                phone: formData.number || 'Not provided',
                company: formData.company || 'Not provided',
                message: formData.message,
                current_date: new Date().toLocaleDateString(),
                current_time: new Date().toLocaleTimeString(),
            };

            await emailjs.send(
                serviceId,
                templateId,
                templateParams,
                publicKey
            );

            setResponseType('success');
            setResponseMessage(t('contact.form-email-submitted'));
            setFormData(emptyForm);

        } catch (error) {
            console.error('EmailJS error:', error);
            setResponseType('error');
            setResponseMessage(t('contact.form-email-not-submitted'));
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <section className={styles.section} id="send-message">
            <div className="container">
                <div className={styles.formGrid}>
                    <div>
                        <p className={styles.eyebrow}>{t('contact.contact-mail')}</p>
                        <h2 className={styles.sectionTitle}>{t('contact.form-title')}</h2>
                        <p className={styles.lead}>{t('contact.form-intro')}</p>
                    </div>

                    <form className={styles.form} onSubmit={handleSubmit}>
                        <div className={styles.field}>
                            <label htmlFor="contact-name">{t('contact.form-name')}</label>
                            <input id="contact-name" className={styles.input} type="text" name="name"
                                   autoComplete="name"
                                   value={formData.name}
                                   onChange={handleInputChange}
                                   required
                                   disabled={isSubmitting}/>
                        </div>
                        <div className={styles.field}>
                            <label htmlFor="contact-email">{t('contact.form-email')}</label>
                            <input id="contact-email" className={styles.input} type="email" name="email"
                                   autoComplete="email"
                                   value={formData.email}
                                   onChange={handleInputChange}
                                   required
                                   disabled={isSubmitting}/>
                        </div>
                        <div className={styles.field}>
                            <label htmlFor="contact-phone">{t('contact.form-phone')}</label>
                            <input id="contact-phone" className={styles.input} type="tel" name="number"
                                   autoComplete="tel"
                                   value={formData.number}
                                   onChange={handleInputChange}
                                   required
                                   disabled={isSubmitting}/>
                        </div>
                        <div className={styles.field}>
                            <label htmlFor="contact-company">{t('contact.form-company')}</label>
                            <input id="contact-company" className={styles.input} type="text" name="company"
                                   autoComplete="organization"
                                   value={formData.company}
                                   onChange={handleInputChange}
                                   required
                                   disabled={isSubmitting}/>
                        </div>
                        <div className={styles.fieldWide}>
                            <label htmlFor="contact-message">{t('contact.form-message')}</label>
                            <textarea id="contact-message" className={styles.textarea} name="message"
                                      value={formData.message}
                                      onChange={handleInputChange}
                                      required
                                      disabled={isSubmitting}></textarea>
                        </div>

                        <div className={styles.formFooter}>
                            <button type="submit" className={styles.button} disabled={isSubmitting}>
                                {t('contact.form-button')}
                                <span className="icon-right-arrow-1" aria-hidden="true"></span>
                            </button>

                            {responseMessage && (
                                <p className={responseType === 'success' ? styles.success : styles.error}
                                   role="status">
                                    {responseMessage}
                                </p>
                            )}
                        </div>
                    </form>
                </div>
            </div>
        </section>
    );
};

export default ContactUsSection;
