import { ExternalLink, Printer } from 'lucide-react';
import { AWARDS, CAPABILITIES, EDUCATION, EXPERIENCE, LANGUAGES } from '../data/portfolio';
import { useLanguage } from '../lib/i18n';

const CAP_TITLE_EN: Record<string, string> = {
  'AI 模型与内容制作': 'AI Models & Content',
  '审美与视觉设计': 'Visual & Aesthetic Design',
  '工具与协作': 'Tools & Collaboration',
};

export function ResumeSection() {
  const { lang, t } = useLanguage();

  return (
    <section id="resume" className="resume-section">
      <div className="container">
        <div className="section-header">
          <div>
            <div className="section-kicker">
              {t('履历档案', 'Curriculum Vitae')}
            </div>
            <h2 className="section-title">
              {t('简历与经历', 'Resume & Experience')}
            </h2>
          </div>

          <button
            type="button"
            className="btn-pill-outline no-print"
            onClick={() => window.print()}
          >
            <Printer size={14} />
            <span>{t('导出 PDF 简历', 'Export PDF Resume')}</span>
          </button>
        </div>

        <div className="resume-grid">
          <div className="resume-group-label">
            {t('工作与项目经历', 'Experience')}
          </div>
          <div className="timeline-list">
            {EXPERIENCE.map((item) => (
              <div className="timeline-row" key={item.period + item.role}>
                <div className="timeline-period">{item.period}</div>
                <div>
                  <div className="timeline-role">
                    {lang === 'zh' ? item.role : item.roleEn || item.role}
                  </div>
                  {(lang === 'zh' ? item.org : item.orgEn || item.org) && (
                    <div className="timeline-org">
                      {lang === 'zh' ? item.org : item.orgEn || item.org}
                    </div>
                  )}
                  {item.description && (
                    <p className="timeline-desc">{item.description}</p>
                  )}
                  {item.certificateImage && (
                    <a
                      href={item.certificateImage}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-pill-outline no-print"
                      style={{ marginTop: 8, padding: '5px 12px' }}
                    >
                      <ExternalLink size={12} />
                      <span>{t('查看证书', 'View Certificate')}</span>
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="resume-grid">
          <div className="resume-group-label">
            {t('荣誉与奖项', 'Awards & Honors')}
          </div>
          <div className="timeline-list">
            {AWARDS.map((item) => (
              <div className="timeline-row" key={item.period + item.role}>
                <div className="timeline-period">{item.period}</div>
                <div>
                  <div className="timeline-role">
                    {lang === 'zh' ? item.role : item.roleEn || item.role}
                  </div>
                  {(lang === 'zh' ? item.org : item.orgEn || item.org) && (
                    <div className="timeline-org">
                      {lang === 'zh' ? item.org : item.orgEn || item.org}
                    </div>
                  )}
                  {item.description && (
                    <p className="timeline-desc">{item.description}</p>
                  )}
                  {item.certificateImage && (
                    <a
                      href={item.certificateImage}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-pill-outline no-print"
                      style={{ marginTop: 8, padding: '5px 12px' }}
                    >
                      <ExternalLink size={12} />
                      <span>{t('查看证书', 'View Certificate')}</span>
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="resume-grid">
          <div className="resume-group-label">
            {t('教育背景', 'Education')}
          </div>
          <div className="timeline-list">
            {EDUCATION.map((item) => (
              <div className="timeline-row" key={item.period}>
                <div className="timeline-period">{item.period}</div>
                <div>
                  <div className="timeline-role">
                    {lang === 'zh' ? item.role : item.roleEn || item.role}
                  </div>
                  {(lang === 'zh' ? item.org : item.orgEn || item.org) && (
                    <div className="timeline-org">
                      {lang === 'zh' ? item.org : item.orgEn || item.org}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="resume-grid">
          <div className="resume-group-label">
            {t('语言能力', 'Languages')}
          </div>
          <div className="timeline-list">
            {LANGUAGES.map((item) => (
              <div className="timeline-row" key={item.role}>
                <div className="timeline-period">{item.period}</div>
                <div>
                  <div className="timeline-role">
                    {lang === 'zh' ? item.role : item.roleEn || item.role}
                  </div>
                  {(lang === 'zh' ? item.org : item.orgEn || item.org) && (
                    <div className="timeline-org">
                      {lang === 'zh' ? item.org : item.orgEn || item.org}
                    </div>
                  )}
                  {item.description && (
                    <p className="timeline-desc">{item.description}</p>
                  )}
                  {item.certificateImage && (
                    <a
                      href={item.certificateImage}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-pill-outline no-print"
                      style={{ marginTop: 8, padding: '5px 12px' }}
                    >
                      <ExternalLink size={12} />
                      <span>{t('查看成绩单', 'View Report')}</span>
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="resume-grid">
          <div className="resume-group-label">
            {t('能力栈', 'Capabilities')}
          </div>
          <div className="capabilities-grid">
            {CAPABILITIES.map((cap) => (
              <div className="capability-col" key={cap.title}>
                <h4>{lang === 'zh' ? cap.title : CAP_TITLE_EN[cap.title] || cap.title}</h4>
                <ul>
                  {cap.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
