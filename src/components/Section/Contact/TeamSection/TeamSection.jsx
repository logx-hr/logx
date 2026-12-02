"use client"
import {useTranslations} from "next-intl";
import styles from "../Contact.module.css";
import {team, telHref} from "../team";

const TeamSection = () => {
    const t = useTranslations();
    return (
        <section className={`${styles.section} ${styles.team}`}>
            <div className="container">
                <div className={styles.sectionHead}>
                    <p className={styles.eyebrow}>{t('contact.team-subtitle')}</p>
                    <h2 className={styles.sectionTitle}>{t('contact.team-title')}</h2>
                </div>

                <div className={styles.teamGrid}>
                    {team.map((member) => (
                        <article className={member.ownRow ? styles.cardOwnRow : styles.card} key={member.name}>
                            <div className={styles.cardPhoto}>
                                <img src={member.image} alt={member.name} loading="lazy"
                                     style={{objectPosition: member.focus}}/>
                            </div>
                            <div className={styles.cardBody}>
                                <h3 className={styles.name}>{member.name}</h3>
                                <p className={styles.role}>{member.roleKey ? t(member.roleKey) : member.role}</p>

                                {(member.phone || member.mobile || member.email) && (
                                    <ul className={styles.links}>
                                        {member.phone && (
                                            <li>
                                                <a href={telHref(member.phone)}>
                                                    <span className={styles.linkLabel}>Tel</span>
                                                    <span className={styles.linkText}>{member.phone}</span>
                                                </a>
                                            </li>
                                        )}
                                        {member.mobile && (
                                            <li>
                                                <a href={telHref(member.mobile)}>
                                                    <span className={styles.linkLabel}>Mob</span>
                                                    <span className={styles.linkText}>{member.mobile}</span>
                                                </a>
                                            </li>
                                        )}
                                        {member.email && (
                                            <li>
                                                <a href={`mailto:${member.email}`} title={member.email}>
                                                    <span className={styles.linkLabel}>Mail</span>
                                                    <span className={styles.linkText}>
                                                        {member.email.split("@")[0]}<wbr/>@{member.email.split("@")[1]}
                                                    </span>
                                                </a>
                                            </li>
                                        )}
                                    </ul>
                                )}
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default TeamSection;
