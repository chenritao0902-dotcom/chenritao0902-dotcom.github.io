import { useEffect, useRef, useState } from 'react';
import { Film, ImagePlus, Upload, X } from 'lucide-react';
import { CATEGORIES, type CategoryId } from '../data/portfolio';
import type { StoredUploadRecord } from '../lib/worksStore';

interface UploadModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (record: StoredUploadRecord) => Promise<void>;
}

const UPLOAD_CATEGORIES = CATEGORIES.filter(
  (c): c is { id: Exclude<CategoryId, 'all'>; label: string; labelZh: string } =>
    c.id !== 'all'
);

const ACCENT_MAP: Record<Exclude<CategoryId, 'all'>, string> = {
  illustration: 'Illus',
  branding: 'Brand',
  typography: 'Type',
  editorial: 'Editorial',
  'ai-film': 'AI Film',
  'motion-ui': 'Motion',
  'visual-design': 'Visual',
};

export function UploadModal({ open, onClose, onSubmit }: UploadModalProps) {
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [videoFile, setVideoFile] = useState<File | null>(null);
  const [title, setTitle] = useState('');
  const [titleZh, setTitleZh] = useState('');
  const [category, setCategory] =
    useState<Exclude<CategoryId, 'all'>>('ai-film');
  const [year, setYear] = useState(String(new Date().getFullYear()));
  const [role, setRole] = useState('');
  const [client, setClient] = useState('');
  const [toolsText, setToolsText] = useState('');
  const [description, setDescription] = useState('');
  const [fit, setFit] = useState<'contain' | 'cover'>('cover');
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const imgInputRef = useRef<HTMLInputElement>(null);
  const vidInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  useEffect(() => {
    return () => {
      if (imagePreview) URL.revokeObjectURL(imagePreview);
    };
  }, [imagePreview]);

  if (!open) return null;

  const handleImagePick = (file: File | null) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setError('请选择图片文件（PNG / JPG / WebP / GIF）作为封面。');
      return;
    }
    if (imagePreview) URL.revokeObjectURL(imagePreview);
    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
    if (!title) {
      setTitle(file.name.replace(/\.[^.]+$/, ''));
    }
    setError(null);
  };

  const handleVideoPick = (file: File | null) => {
    if (!file) return;
    if (!file.type.startsWith('video/')) {
      setError('请选择视频文件（MP4 / WebM / MOV）。');
      return;
    }
    setVideoFile(file);
    setError(null);
  };

  const resetForm = () => {
    if (imagePreview) URL.revokeObjectURL(imagePreview);
    setImageFile(null);
    setImagePreview(null);
    setVideoFile(null);
    setTitle('');
    setTitleZh('');
    setRole('');
    setClient('');
    setToolsText('');
    setDescription('');
    setFit('cover');
    setError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!imageFile) {
      setError('请先上传一张封面图片。');
      return;
    }
    if (!title.trim()) {
      setError('请填写作品标题。');
      return;
    }
    const catMeta = UPLOAD_CATEGORIES.find((c) => c.id === category)!;
    const tools = toolsText
      .split(/[,，、]/)
      .map((s) => s.trim())
      .filter(Boolean);

    const record: StoredUploadRecord = {
      id: `upload-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      title: title.trim(),
      titleZh: titleZh.trim() || `${catMeta.labelZh}作品`,
      category,
      categoryLabel: catMeta.label,
      accentLabel: ACCENT_MAP[category],
      year: year.trim() || String(new Date().getFullYear()),
      role: role.trim() || 'Designer & Creator',
      client: client.trim() || 'Personal Archive',
      description: description.trim(),
      outcome: '已通过本地管理面板上传并保存至浏览器 IndexedDB。',
      tools,
      tags: [catMeta.label, ...tools.slice(0, 2)],
      fit,
      createdAt: Date.now(),
      imageBlob: imageFile,
      videoBlob: videoFile || undefined,
    };

    try {
      setSaving(true);
      await onSubmit(record);
      resetForm();
      onClose();
    } catch {
      setError('保存失败，请检查文件大小或重试。');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      className="modal-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="上传新作品"
    >
      <div className="upload-panel" onClick={(e) => e.stopPropagation()}>
        <div className="upload-header">
          <div>
            <div className="modal-kicker" style={{ marginBottom: 4 }}>
              Add New Work
            </div>
            <h2 className="upload-title">上传作品到档案库</h2>
          </div>
          <button
            type="button"
            className="icon-circle-btn"
            onClick={onClose}
            aria-label="关闭上传弹窗"
          >
            <X size={16} />
          </button>
        </div>

        <form className="upload-form" onSubmit={handleSubmit}>
          <div className="upload-grid">
            {/* Left: Media dropzones */}
            <div className="upload-media-col">
              <div
                className={`upload-dropzone ${imagePreview ? 'has-preview' : ''}`}
                onClick={() => imgInputRef.current?.click()}
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  e.preventDefault();
                  const f = e.dataTransfer.files?.[0] || null;
                  handleImagePick(f);
                }}
              >
                {imagePreview ? (
                  <img
                    src={imagePreview}
                    alt="封面预览"
                    style={{ objectFit: fit }}
                  />
                ) : (
                  <div className="dropzone-placeholder">
                    <ImagePlus size={26} strokeWidth={1.5} />
                    <span>点击或拖拽上传封面图（必填）</span>
                    <small>PNG / JPG / WebP / GIF</small>
                  </div>
                )}
                <input
                  ref={imgInputRef}
                  type="file"
                  accept="image/*"
                  hidden
                  onChange={(e) => handleImagePick(e.target.files?.[0] || null)}
                />
              </div>

              <div className="fit-toggle-row">
                <span>画面适配：</span>
                <button
                  type="button"
                  className={`mini-pill ${fit === 'cover' ? 'active' : ''}`}
                  onClick={() => setFit('cover')}
                >
                  铺满裁切 (Cover)
                </button>
                <button
                  type="button"
                  className={`mini-pill ${fit === 'contain' ? 'active' : ''}`}
                  onClick={() => setFit('contain')}
                >
                  完整裱框 (Contain)
                </button>
              </div>

              <button
                type="button"
                className="video-pick-btn"
                onClick={() => vidInputRef.current?.click()}
              >
                <Film size={15} />
                <span>
                  {videoFile
                    ? `已选视频：${videoFile.name}`
                    : '附加视频文件（可选，MP4 / WebM）'}
                </span>
              </button>
              <input
                ref={vidInputRef}
                type="file"
                accept="video/*"
                hidden
                onChange={(e) => handleVideoPick(e.target.files?.[0] || null)}
              />
            </div>

            {/* Right: Metadata fields */}
            <div className="upload-fields-col">
              <div className="field-row">
                <label className="field-label">
                  标题 / Title *
                  <input
                    type="text"
                    className="field-input"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="例如：Silent Architecture"
                  />
                </label>
                <label className="field-label">
                  中文副标题
                  <input
                    type="text"
                    className="field-input"
                    value={titleZh}
                    onChange={(e) => setTitleZh(e.target.value)}
                    placeholder="例如：静默建筑 · AI 短片"
                  />
                </label>
              </div>

              <div className="field-row">
                <label className="field-label">
                  分类
                  <select
                    className="field-input"
                    value={category}
                    onChange={(e) =>
                      setCategory(e.target.value as Exclude<CategoryId, 'all'>)
                    }
                  >
                    {UPLOAD_CATEGORIES.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.label} · {c.labelZh}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="field-label">
                  年份
                  <input
                    type="text"
                    className="field-input"
                    value={year}
                    onChange={(e) => setYear(e.target.value)}
                    placeholder="2026"
                  />
                </label>
              </div>

              <div className="field-row">
                <label className="field-label">
                  角色 / Role
                  <input
                    type="text"
                    className="field-input"
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    placeholder="Art Direction / AI Workflow"
                  />
                </label>
                <label className="field-label">
                  客户 / 来源
                  <input
                    type="text"
                    className="field-input"
                    value={client}
                    onChange={(e) => setClient(e.target.value)}
                    placeholder="Personal Project"
                  />
                </label>
              </div>

              <label className="field-label">
                工具标签（用逗号分隔）
                <input
                  type="text"
                  className="field-input"
                  value={toolsText}
                  onChange={(e) => setToolsText(e.target.value)}
                  placeholder="Adobe Illustrator, X-tasy, Kling"
                />
              </label>

              <label className="field-label">
                项目简介
                <textarea
                  className="field-input field-textarea"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="简单记录创作概念、工艺流程或项目亮点..."
                />
              </label>

              {error && <div className="upload-error">{error}</div>}
            </div>
          </div>

          <div className="upload-footer" style={{ justifyContent: 'flex-end' }}>
            <div style={{ display: 'flex', gap: 10 }}>
              <button
                type="button"
                className="btn-pill-outline"
                onClick={onClose}
              >
                取消
              </button>
              <button
                type="submit"
                className="btn-pill-dark"
                disabled={saving}
              >
                <Upload size={13} />
                <span>{saving ? '保存中...' : '保存并发布'}</span>
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
