import { useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Image as ImageIcon,
  Play,
  Trash2,
  X,
} from 'lucide-react';
import type { ProjectItem } from '../data/portfolio';
import { useLanguage } from '../lib/i18n';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  onDelete: (id: string) => void;
  isAdmin: boolean;
  hasMultiple: boolean;
}

export function ProjectModal({
  project,
  onClose,
  onPrev,
  onNext,
  onDelete,
  isAdmin,
  hasMultiple,
}: ProjectModalProps) {
  const { lang, t } = useLanguage();
  const [mediaTab, setMediaTab] = useState<'video' | 'still'>('video');
  const [pageIdx, setPageIdx] = useState(0);
  const [confirmDelete, setConfirmDelete] = useState(false);

  const gallery =
    project?.gallery && project.gallery.length > 1 ? project.gallery : null;
  const totalPages = gallery ? gallery.length : 1;
  const activeImage = gallery ? gallery[pageIdx] || project!.image : project?.image || '';

  useEffect(() => {
    setPageIdx(0);
    setConfirmDelete(false);
    if (project?.video) {
      setMediaTab('video');
    } else {
      setMediaTab('still');
    }
  }, [project?.id, project?.video]);

  const goPrevPage = () => {
    if (!gallery) return;
    setPageIdx((i) => (i - 1 + totalPages) % totalPages);
  };

  const goNextPage = () => {
    if (!gallery) return;
    setPageIdx((i) => (i + 1) % totalPages);
  };

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') {
        if (gallery && mediaTab === 'still') {
          setPageIdx((i) => (i - 1 + totalPages) % totalPages);
        } else if (hasMultiple) {
          onPrev();
        }
      }
      if (e.key === 'ArrowRight') {
        if (gallery && mediaTab === 'still') {
          setPageIdx((i) => (i + 1) % totalPages);
        } else if (hasMultiple) {
          onNext();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose, onPrev, onNext, hasMultiple, gallery, mediaTab, totalPages]);

  if (!project) return null;

  return (
    <div
      className="modal-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
    >
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="icon-circle-btn modal-close"
          onClick={onClose}
          aria-label="关闭详情"
        >
          <X size={16} />
        </button>

        <div
          className={`modal-media ${
            !project.video || mediaTab === 'still'
              ? project.fit === 'contain'
                ? 'fit-contain'
                : ''
              : 'video-mode'
          } ${gallery && mediaTab === 'still' ? 'has-thumbs' : ''}`}
        >
          <div className="modal-stage">
            {project.video && mediaTab === 'video' ? (
              <video
                key={project.video}
                src={project.video}
                poster={project.image}
                controls
                playsInline
                autoPlay
                muted
                loop
                className="modal-video"
              />
            ) : (
              <img
                key={activeImage}
                src={activeImage}
                alt={`${project.title} — ${project.titleZh}${
                  gallery ? ` (${pageIdx + 1}/${totalPages})` : ''
                }`}
              />
            )}

            {/* Video / Still toggle */}
            {project.video && (
              <div
                className="modal-media-toggle"
                role="tablist"
                aria-label="切换视频与静帧"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={mediaTab === 'video'}
                  className={`media-tab-btn ${mediaTab === 'video' ? 'active' : ''}`}
                  onClick={() => setMediaTab('video')}
                >
                  <Play size={11} fill="currentColor" />
                  <span>Video</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={mediaTab === 'still'}
                  className={`media-tab-btn ${mediaTab === 'still' ? 'active' : ''}`}
                  onClick={() => setMediaTab('still')}
                >
                  <ImageIcon size={11} />
                  <span>Still</span>
                </button>
              </div>
            )}

            {/* Multi-artboard page counter pill */}
            {gallery && mediaTab === 'still' && (
              <div className="modal-page-badge" aria-live="polite">
                {String(pageIdx + 1).padStart(2, '0')} /{' '}
                {String(totalPages).padStart(2, '0')}
              </div>
            )}

            {/* Prev / Next artboard buttons (or project buttons if single-page) */}
            {(gallery && mediaTab === 'still') || hasMultiple ? (
              <div className="modal-nav-controls">
                <button
                  type="button"
                  className="icon-circle-btn"
                  onClick={gallery && mediaTab === 'still' ? goPrevPage : onPrev}
                  aria-label={
                    gallery && mediaTab === 'still' ? '上一页画板' : '上一个作品'
                  }
                >
                  <ChevronLeft size={16} />
                </button>
                <button
                  type="button"
                  className="icon-circle-btn"
                  onClick={gallery && mediaTab === 'still' ? goNextPage : onNext}
                  aria-label={
                    gallery && mediaTab === 'still' ? '下一页画板' : '下一个作品'
                  }
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            ) : null}
          </div>

          {/* Thumbnail strip for multi-artboard .ai case studies */}
          {gallery && mediaTab === 'still' && (
            <div className="modal-thumbs" role="tablist" aria-label="画板缩略图">
              {gallery.map((src, i) => (
                <button
                  key={src}
                  type="button"
                  role="tab"
                  aria-selected={i === pageIdx}
                  className={`modal-thumb-btn ${i === pageIdx ? 'active' : ''}`}
                  onClick={() => setPageIdx(i)}
                  title={`第 ${i + 1} 页`}
                >
                  <img src={src} alt={`第 ${i + 1} 页`} loading="lazy" />
                  <span className="modal-thumb-num">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="modal-body">
          <div>
            <div className="modal-kicker">
              NO.{project.index} · {project.categoryLabel} · {project.year}
              {gallery ? ` · ${totalPages} ARTBOARDS` : ''}
            </div>
            <h2 className="modal-title">
              {lang === 'zh' ? project.titleZh : project.title}
            </h2>
            <p className="modal-cn-title">
              {lang === 'zh' ? project.title : project.titleZh}
            </p>

            <div className="modal-meta-grid">
              <div>
                <div className="meta-label">Role</div>
                <div className="meta-value">{project.role}</div>
              </div>
              <div>
                <div className="meta-label">Client / Context</div>
                <div className="meta-value">{project.client}</div>
              </div>
              <div>
                <div className="meta-label">Year</div>
                <div className="meta-value">{project.year}</div>
              </div>
              <div>
                <div className="meta-label">
                  {project.duration
                    ? 'Duration'
                    : gallery
                      ? 'Artboards'
                      : 'Category'}
                </div>
                <div className="meta-value">
                  {project.duration ||
                    (gallery ? `${totalPages} Pages` : project.categoryLabel)}
                </div>
              </div>
            </div>

            <div className="meta-label" style={{ marginBottom: 8 }}>
              Workflow &amp; Tools
            </div>
            <div className="tool-tags">
              {project.tools.map((tool) => (
                <span className="tool-tag" key={tool}>
                  {tool}
                </span>
              ))}
            </div>
          </div>

          <div>
            {hasMultiple && gallery && (
              <div className="modal-project-switch">
                <button type="button" onClick={onPrev} className="project-switch-btn">
                  <ChevronLeft size={14} />
                  <span>{t('上一个作品', 'Prev Work')}</span>
                </button>
                <button type="button" onClick={onNext} className="project-switch-btn">
                  <span>{t('下一个作品', 'Next Work')}</span>
                  <ChevronRight size={14} />
                </button>
              </div>
            )}

            {isAdmin && (
              <div className="modal-delete-bar">
                {!confirmDelete ? (
                  <button
                    type="button"
                    className="delete-trigger-btn"
                    onClick={() => setConfirmDelete(true)}
                  >
                    <Trash2 size={13} />
                    <span>{t('删除此作品', 'Delete')}</span>
                  </button>
                ) : (
                  <div className="delete-confirm-row">
                    <span>{t('确认从档案库删除？', 'Delete this work?')}</span>
                    <div style={{ display: 'flex', gap: 6 }}>
                      <button
                        type="button"
                        className="mini-pill"
                        onClick={() => setConfirmDelete(false)}
                      >
                        {t('取消', 'Cancel')}
                      </button>
                      <button
                        type="button"
                        className="mini-pill danger"
                        onClick={() => {
                          onDelete(project.id);
                          setConfirmDelete(false);
                        }}
                      >
                        {t('确认删除', 'Confirm')}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
