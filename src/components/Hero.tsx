import { CATEGORIES, PROFILE, type CategoryId } from '../data/portfolio';
import { useLanguage } from '../lib/i18n';

interface HeroProps {
  activeCategory: CategoryId;
  onSelectCategory: (id: CategoryId) => void;
}

const STAT_ZH: Record<string, string> = {
  'Selected Works': '精选作品',
  'Type Design Works': '字体设计',
  'Illustration Series': '插画海报',
};

export function Hero({ activeCategory, onSelectCategory }: HeroProps) {
  const { lang, t } = useLanguage();

  const handleTagClick = (id: CategoryId) => {
    onSelectCategory(id);
    const el = document.getElementById('works');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="top" className="hero">
      <div className="container">
        <div className="hero-eyebrow">
          <span className="status-dot" aria-hidden="true" />
          <span>
            {t(PROFILE.roleZh, PROFILE.roleEn)} · {PROFILE.location}
          </span>
        </div>

        <h1 className="hero-wordmark">{PROFILE.name}</h1>

        <p className="hero-tagline">
          <strong>{t(PROFILE.roleZh, PROFILE.roleEn)}</strong>
        </p>

        <div className="hero-stats" aria-label={t('核心数据', 'Metrics')}>
          {PROFILE.stats.map((stat) => (
            <div className="stat-item" key={stat.label}>
              <span className="stat-number">{stat.number}</span>
              <span className="stat-label">
                {lang === 'zh' ? STAT_ZH[stat.label] || stat.label : stat.label}
              </span>
            </div>
          ))}
        </div>

        <div
          className="hero-tags"
          role="tablist"
          aria-label={t('作品分类筛选', 'Filter categories')}
        >
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={activeCategory === cat.id}
              className={`btn-pill-outline ${
                activeCategory === cat.id ? 'active' : ''
              }`}
              onClick={() => handleTagClick(cat.id)}
            >
              {lang === 'zh' ? cat.labelZh : cat.label}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
