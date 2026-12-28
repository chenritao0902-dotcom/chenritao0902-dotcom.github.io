import { useMemo, useState } from 'react';
import { Play } from 'lucide-react';
import {
  DRAMA_ENTRIES,
  DRAMA_SERIES,
  DRAMA_SUBDIRS,
  type DramaSeriesId,
  type DramaSubDirId,
} from '../data/drama';
import type { ProjectItem } from '../data/portfolio';
import { useLanguage } from '../lib/i18n';

interface DramaSectionProps {
  onOpenProject: (project: ProjectItem) => void;
}

export function DramaSection({ onOpenProject }: DramaSectionProps) {
  const { lang, t } = useLanguage();
  const [activeSeries, setActiveSeries] = useState<DramaSeriesId>('all');
  const [activeSubDir, setActiveSubDir] = useState<DramaSubDirId>('all');

  const seriesItems = useMemo(() => {
    if (activeSeries === 'all') return DRAMA_ENTRIES;
    return DRAMA_ENTRIES.filter((item) => item.series === activeSeries);
  }, [activeSeries]);

  const filtered = useMemo(() => {
    if (activeSubDir === 'all') return seriesItems;
    return seriesItems.filter((item) => item.subDir === activeSubDir);
  }, [seriesItems, activeSubDir]);

  const getSeriesCount = (id: DramaSeriesId) => {
    if (id === 'all') return DRAMA_ENTRIES.length;
    return DRAMA_ENTRIES.filter((item) => item.series === id).length;
  };

  const getSubCount = (id: DramaSubDirId) => {
    if (id === 'all') return seriesItems.length;
    return seriesItems.filter((item) => item.subDir === id).length;
  };

  return (
    <section id="drama" className="drama-section">
      <div className="container">
        <div className="drama-header">
          <div>
            <div className="section-kicker">AI Short Drama Archive</div>
            <h2 className="section-title">
              {t('AI 短剧专栏', 'AI Short Drama')}
            </h2>
          </div>
        </div>

        {/* Level 1: Series switcher */}
        <div className="drama-series-bar" role="tablist" aria-label="按剧集筛选">
          {DRAMA_SERIES.map((s) => (
            <button
              key={s.id}
              type="button"
              role="tab"
              aria-selected={activeSeries === s.id}
              className={`drama-series-btn ${activeSeries === s.id ? 'active' : ''}`}
              onClick={() => {
                setActiveSeries(s.id);
                setActiveSubDir('all');
              }}
            >
              <span>{lang === 'zh' ? s.label : s.labelEn}</span>
              <span className="drama-series-count">{getSeriesCount(s.id)}</span>
            </button>
          ))}
        </div>

        {/* Level 2: Sub-directory tabs */}
        <div className="drama-tabs" role="tablist" aria-label="AI 短剧次目录">
          {DRAMA_SUBDIRS.map((dir) => {
            const count = getSubCount(dir.id);
            return (
              <button
                key={dir.id}
                type="button"
                role="tab"
                aria-selected={activeSubDir === dir.id}
                className={`drama-tab-btn ${activeSubDir === dir.id ? 'active' : ''}`}
                onClick={() => setActiveSubDir(dir.id)}
              >
                <span className="drama-tab-zh">
                  {lang === 'zh' ? dir.label : dir.labelEn}
                </span>
                <span className="drama-tab-count">({count})</span>
              </button>
            );
          })}
        </div>

        {filtered.length === 0 ? (
          <div className="empty-state">{t('暂无内容', 'No items')}</div>
        ) : (
          <div className="drama-grid">
            {filtered.map((entry) => (
              <button
                key={entry.id}
                type="button"
                className="drama-card"
                onClick={() => onOpenProject(entry)}
                aria-label={`查看短剧档案 ${entry.titleZh}`}
              >
                <div
                  className={`drama-thumb ${entry.fit === 'contain' ? 'fit-contain' : ''}`}
                >
                  <img
                    src={entry.image}
                    alt={`${entry.title} — ${entry.titleZh}`}
                    loading="lazy"
                  />
                  <span className="work-badge">{entry.accentLabel}</span>
                  {entry.video && (
                    <span className="work-video-pill" aria-label="包含视频预览">
                      <Play size={10} fill="currentColor" />
                      <span>{entry.duration || 'Video'}</span>
                    </span>
                  )}
                </div>

                <div className="drama-card-meta">
                  <div className="drama-folder-code">{entry.folderCode}</div>
                  <div className="drama-card-title">
                    {lang === 'zh' ? entry.titleZh : entry.title}
                  </div>
                  <div className="drama-card-en">
                    {lang === 'zh' ? entry.title : entry.titleZh}
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
