import { useState } from 'react';
import {
  LayoutGrid,
  Grid3x3,
  Play,
  Plus,
  RotateCcw,
  Search,
  SlidersHorizontal,
  Trash2,
  X,
} from 'lucide-react';
import {
  CATEGORIES,
  type CategoryId,
  type ProjectItem,
} from '../data/portfolio';
import { useLanguage } from '../lib/i18n';

interface GalleryProps {
  allProjects: ProjectItem[];
  activeCategory: CategoryId;
  onSelectCategory: (id: CategoryId) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  viewMode: 'editorial' | 'wall';
  onViewModeChange: (mode: 'editorial' | 'wall') => void;
  isAdmin: boolean;
  manageMode: boolean;
  onToggleManage: () => void;
  onOpenUpload: () => void;
  onDeleteProject: (id: string) => void;
  onMoveProjectCategory: (id: string, target: Exclude<CategoryId, 'all'>) => void;
  deletedBuiltInCount: number;
  onRestoreDefaults: () => void;
  filteredProjects: ProjectItem[];
  onOpenProject: (project: ProjectItem) => void;
}

export function Gallery({
  allProjects,
  activeCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  viewMode,
  onViewModeChange,
  isAdmin,
  manageMode,
  onToggleManage,
  onOpenUpload,
  onDeleteProject,
  onMoveProjectCategory,
  deletedBuiltInCount,
  onRestoreDefaults,
  filteredProjects,
  onOpenProject,
}: GalleryProps) {
  const { lang, t } = useLanguage();
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const [dropCatId, setDropCatId] = useState<CategoryId | null>(null);

  const getCount = (id: CategoryId) => {
    if (id === 'all') return allProjects.length;
    return allProjects.filter((p) => p.category === id).length;
  };

  const handleCardDragStart = (e: React.DragEvent, id: string) => {
    if (!isAdmin) return;
    setDraggingId(id);
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('application/x-chen-work-id', id);
    e.dataTransfer.setData('text/plain', id);
  };

  const handleCardDragEnd = () => {
    setDraggingId(null);
    setDropCatId(null);
  };

  const handleCategoryDragOver = (e: React.DragEvent, catId: CategoryId) => {
    if (!isAdmin || catId === 'all') return;
    const isInternal =
      draggingId !== null ||
      e.dataTransfer.types.includes('application/x-chen-work-id');
    if (!isInternal) return;
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    if (dropCatId !== catId) setDropCatId(catId);
  };

  const handleCategoryDrop = (e: React.DragEvent, catId: CategoryId) => {
    if (!isAdmin || catId === 'all') return;
    const workId =
      e.dataTransfer.getData('application/x-chen-work-id') || draggingId;
    if (!workId) return;
    e.preventDefault();
    e.stopPropagation();
    setDropCatId(null);
    setDraggingId(null);
    onMoveProjectCategory(workId, catId);
  };

  return (
    <section id="works" className="gallery-section">
      <div className="container">
        <div className="search-bar">
          <Search size={20} strokeWidth={1.6} className="search-icon" />
          <input
            type="text"
            className="search-input"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search..."
            aria-label={t('搜索作品', 'Search works')}
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label={t('清空搜索', 'Clear search')}
              className="icon-circle-btn"
              style={{ width: 30, height: 30 }}
            >
              <X size={14} />
            </button>
          )}

          {isAdmin && (
            <>
              <button
                type="button"
                className="btn-pill-dark toolbar-btn"
                onClick={onOpenUpload}
                title={t('上传新作品', 'Upload new work')}
              >
                <Plus size={13} />
                <span>{t('上传', 'Upload')}</span>
              </button>

              <button
                type="button"
                className={`btn-pill-outline toolbar-btn ${manageMode ? 'active' : ''}`}
                onClick={onToggleManage}
                title={t('管理模式', 'Manage mode')}
              >
                <SlidersHorizontal size={13} />
                <span>{manageMode ? t('完成', 'Done') : t('管理', 'Manage')}</span>
              </button>
            </>
          )}

          <div className="view-toggle" role="group" aria-label={t('视图模式', 'View mode')}>
            <button
              type="button"
              className={`view-btn ${viewMode === 'editorial' ? 'active' : ''}`}
              onClick={() => onViewModeChange('editorial')}
              title="Grid"
            >
              <LayoutGrid size={14} />
              <span>Grid</span>
            </button>
            <button
              type="button"
              className={`view-btn ${viewMode === 'wall' ? 'active' : ''}`}
              onClick={() => onViewModeChange('wall')}
              title="Wall"
            >
              <Grid3x3 size={14} />
              <span>Wall</span>
            </button>
          </div>
        </div>

        <div className="catalog-layout">
          <aside className="catalog-sidebar">
            <ul className="filter-list">
              {CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <button
                    type="button"
                    className={`filter-item-btn ${
                      activeCategory === cat.id ? 'active' : ''
                    } ${dropCatId === cat.id ? 'drop-target' : ''}`}
                    onClick={() => onSelectCategory(cat.id)}
                    onDragOver={(e) => handleCategoryDragOver(e, cat.id)}
                    onDragLeave={() => {
                      if (dropCatId === cat.id) setDropCatId(null);
                    }}
                    onDrop={(e) => handleCategoryDrop(e, cat.id)}
                  >
                    <span>{lang === 'zh' ? cat.labelZh : cat.label}</span>
                    <span className="filter-count">({getCount(cat.id)})</span>
                  </button>
                </li>
              ))}
            </ul>

            {isAdmin && deletedBuiltInCount > 0 && (
              <div className="sidebar-note">
                <button
                  type="button"
                  className="restore-btn"
                  style={{ marginTop: 0 }}
                  onClick={onRestoreDefaults}
                >
                  <RotateCcw size={12} />
                  <span>
                    {t(
                      `恢复已删除 (${deletedBuiltInCount})`,
                      `Restore (${deletedBuiltInCount})`
                    )}
                  </span>
                </button>
              </div>
            )}
          </aside>

          <div
            className={`works-grid ${viewMode === 'wall' ? 'wall-mode' : ''} ${
              manageMode ? 'manage-mode' : ''
            }`}
          >
            {filteredProjects.length === 0 ? (
              <div className="empty-state">
                {t('没有找到匹配的作品。', 'No matching works.')}
                <button
                  type="button"
                  onClick={() => {
                    onSelectCategory('all');
                    onSearchChange('');
                  }}
                  style={{
                    marginLeft: 8,
                    textDecoration: 'underline',
                    color: '#131313',
                    fontWeight: 500,
                  }}
                >
                  {t('重置筛选', 'Reset')}
                </button>
              </div>
            ) : (
              filteredProjects.map((project) => (
                <div
                  className={`work-card-wrap ${isAdmin ? 'is-draggable' : ''} ${
                    draggingId === project.id ? 'is-dragging' : ''
                  }`}
                  key={project.id}
                  draggable={isAdmin}
                  onDragStart={(e) => handleCardDragStart(e, project.id)}
                  onDragEnd={handleCardDragEnd}
                >
                  <button
                    type="button"
                    className="work-card"
                    onClick={() => onOpenProject(project)}
                    aria-label={lang === 'zh' ? project.titleZh : project.title}
                  >
                    <div
                      className={`work-thumb ${
                        project.fit === 'contain' ? 'fit-contain' : ''
                      }`}
                    >
                      <img
                        src={project.image}
                        alt={lang === 'zh' ? project.titleZh : project.title}
                        loading="lazy"
                        draggable={false}
                      />
                      <span className="work-badge">{project.accentLabel}</span>
                      {project.video && (
                        <span className="work-video-pill" aria-label="Video">
                          <Play size={10} fill="currentColor" />
                          <span>Video</span>
                        </span>
                      )}
                      {!project.video &&
                        project.gallery &&
                        project.gallery.length > 1 && (
                          <span className="work-video-pill">
                            <span>{project.gallery.length}P</span>
                          </span>
                        )}
                      <div className="work-overlay">
                        <span className="work-overlay-title">
                          {lang === 'zh' ? project.titleZh : project.title}
                        </span>
                        <span className="work-overlay-meta">{project.year}</span>
                      </div>
                    </div>

                    <div className="work-meta">
                      <div>
                        <div className="work-title">
                          {lang === 'zh' ? project.titleZh : project.title}
                        </div>
                        <div className="work-subtitle">
                          {lang === 'zh' ? project.title : project.categoryLabel}
                        </div>
                      </div>
                      <span className="work-year">{project.year}</span>
                    </div>
                  </button>

                  {isAdmin && manageMode && (
                    <button
                      type="button"
                      className="card-delete-btn"
                      onClick={(e) => {
                        e.stopPropagation();
                        onDeleteProject(project.id);
                      }}
                      title={t('删除', 'Delete')}
                      aria-label={t('删除', 'Delete')}
                    >
                      <Trash2 size={13} />
                    </button>
                  )}
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
