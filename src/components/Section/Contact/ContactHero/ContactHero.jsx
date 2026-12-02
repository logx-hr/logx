"use client"
import {useTranslations} from "next-intl";
import styles from "../Contact.module.css";
import {office} from "../team";

const ContactHero = () => {
    const t = useTranslations();
    return (
        <section className={styles.hero}>
            <div className="container">
                <div className={styles.heroGrid}>
                    <div>
                        <p className={styles.eyebrow}>{t('contact.contact-subtitle')}</p>
                        <h1 className={styles.title}>{t('contact.contact-title')}</h1>
                        <p className={styles.lead}>{t('contact.hero-intro')}</p>

                        <ul className={styles.facts}>
                            <li className={styles.fact}>
                                <span className={`${styles.factIcon} icon-location`}></span>
                                <div>
                                    <span className={styles.factLabel}>{t('contact.contact-office')}</span>
                                    <span className={styles.factValue}>{office.address.join(", ")}</span>
                                </div>
                            </li>
                            <li className={styles.fact}>
                                <span className={`${styles.factIcon} icon-time`}></span>
                                <div>
                                    <span className={styles.factLabel}>{t('contact.contact-available')}</span>
                                    <span className={styles.factValue}>{t('contact.contact-hours')}, {office.hours}</span>
                                </div>
                            </li>
                        </ul>
                    </div>

                    <figure className={styles.heroImage}>
                        <img src="/img/team/team.jpg" alt={t('contact.team-subtitle')}/>
                    </figure>
                </div>
            </div>
        </section>
    );
};

export default ContactHero;
