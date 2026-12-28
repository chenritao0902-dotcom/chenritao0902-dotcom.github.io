import { useEffect, useMemo, useRef, useState } from 'react';
import { Upload } from 'lucide-react';
import { AboutContact } from './components/AboutContact';
import { DramaSection } from './components/DramaSection';
import { Gallery } from './components/Gallery';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { ProjectModal } from './components/ProjectModal';
import { ResumeSection } from './components/ResumeSection';
import { UploadModal } from './components/UploadModal';
import {
  CATEGORIES,
  PROJECTS,
  type CategoryId,
  type ProjectItem,
} from './data/portfolio';
import {
  deleteUploadedWork,
  loadCategoryOverrides,
  loadDeletedBuiltInIds,
  loadUploadedWorks,
  saveCategoryOverrides,
  saveDeletedBuiltInIds,
  saveUploadedWork,
  updateUploadedWorkCategory,
  type StoredUploadRecord,
} from './lib/worksStore';
import { useLanguage } from './lib/i18n';

const ACCENT_MAP: Record<Exclude<CategoryId, 'all'>, string> = {
  illustration: 'Illus',
  branding: 'Brand',
  typography: 'Type',
  editorial: 'Poster',
  'ai-film': 'AI Film',
  'motion-ui': 'Motion',
  'visual-design': 'Visual',
};

async function createVideoPosterBlob(file: File): Promise<Blob> {
  return new Promise((resolve) => {
    const fallback = () => {
      const c = document.createElement('canvas');
      c.width = 800;
      c.height = 600;
      const ctx = c.getContext('2d');
      if (ctx) {
        ctx.fillStyle = '#131313';
        ctx.fillRect(0, 0, c.width, c.height);
        ctx.fillStyle = '#ffffff';
        ctx.font = '500 32px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('VIDEO', c.width / 2, c.height / 2 + 10);
      }
      c.toBlob(
        (b) => resolve(b || new Blob([], { type: 'image/png' })),
        'image/png'
      );
    };

    const url = URL.createObjectURL(file);
    const video = document.createElement('video');
    video.muted = true;
    video.playsInline = true;
    video.preload = 'metadata';
    video.src = url;

    const timer = window.setTimeout(() => {
      URL.revokeObjectURL(url);
      fallback();
    }, 3500);

    video.onloadeddata = () => {
      try {
        video.currentTime = Math.min(0.5, video.duration / 4 || 0);
      } catch {
        window.clearTimeout(timer);
        URL.revokeObjectURL(url);
        fallback();
      }
    };

    video.onseeked = () => {
      window.clearTimeout(timer);
      const w = video.videoWidth || 800;
      const h = video.videoHeight || 600;
      const c = document.createElement('canvas');
      c.width = w;
      c.height = h;
      const ctx = c.getContext('2d');
      if (ctx) ctx.drawImage(video, 0, 0, w, h);
      c.toBlob(
        (b) => {
          URL.revokeObjectURL(url);
          resolve(b || new Blob([], { type: 'image/jpeg' }));
        },
        'image/jpeg',
        0.86
      );
    };

    video.onerror = () => {
      window.clearTimeout(timer);
      URL.revokeObjectURL(url);
      fallback();
    };
  });
}

export default function App() {
  const { lang, t } = useLanguage();
  const [uploadedProjects, setUploadedProjects] = useState<ProjectItem[]>([]);
  const [deletedBuiltInIds, setDeletedBuiltInIds] = useState<string[]>(() =>
    loadDeletedBuiltInIds()
  );
  const [categoryOverrides, setCategoryOverrides] = useState<
    Record<string, Exclude<CategoryId, 'all'>>
  >(() => loadCategoryOverrides());
  const [activeCategory, setActiveCategory] = useState<CategoryId>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'editorial' | 'wall'>('editorial');
  const [isAdmin, setIsAdmin] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return new URLSearchParams(window.location.search).get('admin') === '1';
  });
  const [manageMode, setManageMode] = useState(false);
  const [uploadOpen, setUploadOpen] = useState(false);
  const [osDragActive, setOsDragActive] = useState(false);
  const osDragDepthRef = useRef(0);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (message: string) => {
    setToast(message);
    window.setTimeout(() => setToast(null), 2400);
  };

  useEffect(() => {
    loadUploadedWorks().then((items) => setUploadedProjects(items));
  }, []);

  const toggleAdmin = () => {
    setIsAdmin((prev) => {
      const next = !prev;
      if (!next) {
        setManageMode(false);
        setUploadOpen(false);
        setOsDragActive(false);
      }
      showToast(next ? t('已进入编辑模式', 'Edit mode on') : t('已回到展示模式', 'View mode'));
      return next;
    });
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.altKey && e.shiftKey && e.key.toLowerCase() === 'a') {
        e.preventDefault();
        toggleAdmin();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // OS-level file drag & drop auto-upload (ONLY in edit mode)
  const handleQuickDropFiles = async (fileList: FileList) => {
    const files = [...fileList].filter(
      (f) => f.type.startsWith('image/') || f.type.startsWith('video/')
    );
    if (files.length === 0) return;

    const targetCat: Exclude<CategoryId, 'all'> =
      activeCategory === 'all' ? 'visual-design' : activeCategory;
    const catMeta = CATEGORIES.find((c) => c.id === targetCat)!;

    const created: ProjectItem[] = [];
    for (const file of files) {
      const isVideo = file.type.startsWith('video/');
      const imageBlob = isVideo ? await createVideoPosterBlob(file) : file;
      const cleanName = file.name.replace(/\.[^.]+$/, '');
      const record: StoredUploadRecord = {
        id: `upload-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        title: cleanName,
        titleZh: cleanName,
        category: targetCat,
        categoryLabel: catMeta.label,
        accentLabel: ACCENT_MAP[targetCat],
        year: String(new Date().getFullYear()),
        role: isVideo ? 'AI Film / Video' : 'Designer',
        client: 'Personal Upload',
        description: '',
        outcome: '',
        tools: [isVideo ? 'Video' : 'Image'],
        tags: [catMeta.label],
        fit: 'contain',
        createdAt: Date.now(),
        imageBlob,
        videoBlob: isVideo ? file : undefined,
      };
      const item = await saveUploadedWork(record);
      created.push(item);
    }

    if (created.length > 0) {
      setUploadedProjects((prev) => [...created, ...prev]);
      showToast(
        t(
          `已自动上传 ${created.length} 个文件至「${catMeta.labelZh}」`,
          `Uploaded ${created.length} file(s) to ${catMeta.label}`
        )
      );
    }
  };

  useEffect(() => {
    if (!isAdmin) return;

    const isFileDrag = (e: DragEvent) =>
      Boolean(e.dataTransfer?.types?.includes('Files'));

    const onDragEnter = (e: DragEvent) => {
      if (!isFileDrag(e)) return;
      e.preventDefault();
      osDragDepthRef.current += 1;
      setOsDragActive(true);
    };

    const onDragOver = (e: DragEvent) => {
      if (!isFileDrag(e)) return;
      e.preventDefault();
      if (e.dataTransfer) e.dataTransfer.dropEffect = 'copy';
    };

    const onDragLeave = (e: DragEvent) => {
      if (!isFileDrag(e)) return;
      osDragDepthRef.current = Math.max(0, osDragDepthRef.current - 1);
      if (osDragDepthRef.current === 0) {
        setOsDragActive(false);
      }
    };

    const onDrop = (e: DragEvent) => {
      if (!isFileDrag(e)) return;
      e.preventDefault();
      osDragDepthRef.current = 0;
      setOsDragActive(false);
      if (e.dataTransfer?.files && e.dataTransfer.files.length > 0) {
        void handleQuickDropFiles(e.dataTransfer.files);
      }
    };

    window.addEventListener('dragenter', onDragEnter);
    window.addEventListener('dragover', onDragOver);
    window.addEventListener('dragleave', onDragLeave);
    window.addEventListener('drop', onDrop);
    return () => {
      window.removeEventListener('dragenter', onDragEnter);
      window.removeEventListener('dragover', onDragOver);
      window.removeEventListener('dragleave', onDragLeave);
      window.removeEventListener('drop', onDrop);
    };
  }, [isAdmin, activeCategory, lang]);

  const allProjects = useMemo(() => {
    const visibleBuiltIn = PROJECTS.filter(
      (p) => !deletedBuiltInIds.includes(p.id)
    ).map((p) => {
      const ov = categoryOverrides[p.id];
      if (!ov) return p;
      const meta = CATEGORIES.find((c) => c.id === ov);
      return {
        ...p,
        category: ov,
        categoryLabel: meta ? meta.label : p.categoryLabel,
        accentLabel: ACCENT_MAP[ov] || p.accentLabel,
      };
    });
    return [...uploadedProjects, ...visibleBuiltIn];
  }, [uploadedProjects, deletedBuiltInIds, categoryOverrides]);

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return allProjects.filter((p) => {
      const matchCat =
        activeCategory === 'all' || p.category === activeCategory;
      if (!matchCat) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.titleZh.toLowerCase().includes(q) ||
        p.categoryLabel.toLowerCase().includes(q) ||
        p.tools.some((t) => t.toLowerCase().includes(q)) ||
        p.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [allProjects, activeCategory, searchQuery]);

  const currentIndex = selectedProject
    ? filteredProjects.findIndex((p) => p.id === selectedProject.id)
    : -1;

  const handlePrev = () => {
    if (filteredProjects.length <= 1 || currentIndex === -1) return;
    const prevIdx =
      (currentIndex - 1 + filteredProjects.length) % filteredProjects.length;
    setSelectedProject(filteredProjects[prevIdx]);
  };

  const handleNext = () => {
    if (filteredProjects.length <= 1 || currentIndex === -1) return;
    const nextIdx = (currentIndex + 1) % filteredProjects.length;
    setSelectedProject(filteredProjects[nextIdx]);
  };

  const handleUploadSubmit = async (record: StoredUploadRecord) => {
    const created = await saveUploadedWork(record);
    setUploadedProjects((prev) => [created, ...prev]);
    setActiveCategory('all');
    showToast(t(`已上传：${created.title}`, `Uploaded: ${created.title}`));
  };

  const handleMoveProjectCategory = async (
    id: string,
    target: Exclude<CategoryId, 'all'>
  ) => {
    const meta = CATEGORIES.find((c) => c.id === target);
    if (!meta) return;
    const accent = ACCENT_MAP[target];
    const isUploaded = uploadedProjects.some((p) => p.id === id);

    if (isUploaded) {
      await updateUploadedWorkCategory(id, target, meta.label, accent);
      setUploadedProjects((prev) =>
        prev.map((p) =>
          p.id === id
            ? {
                ...p,
                category: target,
                categoryLabel: meta.label,
                accentLabel: accent,
              }
            : p
        )
      );
    } else {
      const next = { ...categoryOverrides, [id]: target };
      setCategoryOverrides(next);
      saveCategoryOverrides(next);
    }
    showToast(
      t(`已移动至「${meta.labelZh}」`, `Moved to ${meta.label}`)
    );
  };

  const handleDeleteProject = async (id: string) => {
    const isUploaded = uploadedProjects.some((p) => p.id === id);
    if (isUploaded) {
      await deleteUploadedWork(id);
      setUploadedProjects((prev) => prev.filter((p) => p.id !== id));
    } else {
      const next = Array.from(new Set([...deletedBuiltInIds, id]));
      setDeletedBuiltInIds(next);
      saveDeletedBuiltInIds(next);
    }
    if (selectedProject?.id === id) {
      setSelectedProject(null);
    }
    showToast(t('已删除', 'Deleted'));
  };

  const handleRestoreDefaults = () => {
    setDeletedBuiltInIds([]);
    saveDeletedBuiltInIds([]);
    showToast(t('已恢复全部默认作品', 'Restored all works'));
  };

  const activeCatMeta = CATEGORIES.find((c) => c.id === activeCategory);
  const dropTargetName =
    activeCategory === 'all'
      ? t('视觉与资产', 'Visual Design')
      : lang === 'zh'
        ? activeCatMeta?.labelZh
        : activeCatMeta?.label;

  return (
    <div className="app">
      <Navbar onToggleAdmin={toggleAdmin} />
      <main>
        <Hero
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
        />
        <Gallery
          allProjects={allProjects}
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          viewMode={viewMode}
          onViewModeChange={setViewMode}
          isAdmin={isAdmin}
          manageMode={manageMode}
          onToggleManage={() => setManageMode((v) => !v)}
          onOpenUpload={() => setUploadOpen(true)}
          onDeleteProject={handleDeleteProject}
          onMoveProjectCategory={handleMoveProjectCategory}
          deletedBuiltInCount={deletedBuiltInIds.length}
          onRestoreDefaults={handleRestoreDefaults}
          filteredProjects={filteredProjects}
          onOpenProject={setSelectedProject}
        />
        <DramaSection onOpenProject={setSelectedProject} />
        <ResumeSection />
        <AboutContact
          onCopyEmail={() => showToast(t('已复制邮箱', 'Email copied'))}
        />
      </main>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onPrev={handlePrev}
        onNext={handleNext}
        onDelete={handleDeleteProject}
        isAdmin={isAdmin}
        hasMultiple={filteredProjects.length > 1}
      />

      {isAdmin && (
        <UploadModal
          open={uploadOpen}
          onClose={() => setUploadOpen(false)}
          onSubmit={handleUploadSubmit}
        />
      )}

      {isAdmin && osDragActive && (
        <div className="os-drop-overlay" aria-live="polite">
          <div className="os-drop-box">
            <Upload size={32} strokeWidth={1.5} />
            <div className="os-drop-title">
              {t(`松开即可上传至「${dropTargetName}」`, `Drop to upload to ${dropTargetName}`)}
            </div>
            <div className="os-drop-sub">PNG / JPG / WebP / MP4 / WebM</div>
          </div>
        </div>
      )}

      {toast && (
        <div className="toast" role="status" aria-live="polite">
          {toast}
        </div>
      )}
    </div>
  );
}
