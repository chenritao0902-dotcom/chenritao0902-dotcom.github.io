import { Check, Copy, Mail } from 'lucide-react';
import { useState } from 'react';
import { PROFILE } from '../data/portfolio';
import { useLanguage } from '../lib/i18n';

interface AboutContactProps {
  onCopyEmail: () => void;
}

export function AboutContact({ onCopyEmail }: AboutContactProps) {
  const [copied, setCopied] = useState(false);
  const { lang, t } = useLanguage();

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = PROFILE.email;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopied(true);
    onCopyEmail();
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <>
      <section id="about" className="about-section">
        <div className="container">
          <div className="about-grid">
            <div className="resume-group-label">
              {t('关于与联系', 'About & Contact')}
            </div>
            <div id="contact">
              <div className="resume-group-label" style={{ marginBottom: 12, color: '#797979' }}>
                {PROFILE.fullName} · {PROFILE.location}
              </div>
              <p className="about-sub" style={{ maxWidth: 740, color: '#2b2b2b', fontSize: 15, lineHeight: 1.8 }}>
                {lang === 'zh' ? PROFILE.backgroundZh : PROFILE.backgroundEn}
              </p>
              <div className="contact-actions">
                <a href={`mailto:${PROFILE.email}`} className="btn-pill-dark">
                  <Mail size={14} />
                  <span>{PROFILE.email}</span>
                </a>
                <button
                  type="button"
                  className="btn-pill-outline"
                  onClick={handleCopy}
                >
                  {copied ? <Check size={14} /> : <Copy size={14} />}
                  <span>
                    {copied
                      ? t('已复制邮箱', 'Copied')
                      : t('复制邮箱', 'Copy Email')}
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="container footer-inner">
          <span>© 2026 {PROFILE.name}. All rights reserved.</span>
          <span>{PROFILE.availability}</span>
        </div>
      </footer>
    </>
  );
}
