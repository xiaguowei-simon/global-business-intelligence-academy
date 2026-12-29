import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Bookmark,
  Download,
  FolderPlus,
  PenLine,
  Plus,
  Trash2,
  Upload,
} from 'lucide-react';
import { ALL_COMPANIES, getCompanyById } from '../data/companies';
import { CASE_STUDIES } from '../data/caseStudies';
import { SECTOR_MAP } from '../data/sectors';
import { ResearchItemStatus } from '../types/domain';
import { WorkspaceStore } from '../store/useWorkspaceStore';

interface WorkspacePageProps {
  store: WorkspaceStore;
}

export const WorkspacePage: React.FC<WorkspacePageProps> = ({ store }) => {
  const [tab, setTab] = useState<'lists' | 'notes' | 'bookmarks'>('lists');

  // New note form state
  const [noteTitle, setNoteTitle] = useState('');
  const [noteCompanyId, setNoteCompanyId] = useState('');
  const [noteContent, setNoteContent] = useState('');
  const [noteTags, setNoteTags] = useState('');

  // New research list form state
  const [listName, setListName] = useState('');
  const [listDesc, setListDesc] = useState('');
  const [addCompanyMap, setAddCompanyMap] = useState<Record<string, string>>({});
  const [backupNotice, setBackupNotice] = useState('');

  const handleCreateNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteContent.trim()) return;
    const comp = noteCompanyId ? getCompanyById(noteCompanyId) : undefined;
    store.addNote({
      title: noteTitle.trim() || (comp ? `${comp.nameZh} 研究笔记` : '商业研究笔记'),
      content: noteContent,
      companyId: comp?.id,
      companyName: comp?.nameZh,
      tags: noteTags
        .split(/[,，\s]+/)
        .map((t) => t.trim())
        .filter(Boolean),
    });
    setNoteTitle('');
    setNoteCompanyId('');
    setNoteContent('');
    setNoteTags('');
  };

  const handleCreateList = (e: React.FormEvent) => {
    e.preventDefault();
    if (!listName.trim()) return;
    store.createResearchList(listName, listDesc);
    setListName('');
    setListDesc('');
  };

  const handleExport = () => {
    const json = store.exportWorkspaceJson();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `gbi-academy-workspace-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setBackupNotice('已导出本地研究备份 JSON 文件');
    setTimeout(() => setBackupNotice(''), 2500);
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const ok = store.importWorkspaceJson(String(reader.result || ''));
      setBackupNotice(ok ? '已成功导入研究数据！' : '文件格式无效，导入失败');
      setTimeout(() => setBackupNotice(''), 3000);
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <div>
      <div className="page-header">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
          <div>
            <h1 className="page-title">个人研究工作台（纯本地离线保存）</h1>
            <p className="page-subtitle">
              管理你的自定义研究清单、企业收藏与深度笔记，所有数据自动保存在浏览器本地并支持 JSON 导入导出。
            </p>
          </div>
          <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            <button type="button" className="btn btn-secondary btn-sm" onClick={handleExport}>
              <Download size={14} /> 导出备份
            </button>
            <label className="btn btn-secondary btn-sm" style={{ cursor: 'pointer' }}>
              <Upload size={14} /> 导入恢复
              <input type="file" accept="application/json" onChange={handleImport} style={{ display: 'none' }} />
            </label>
          </div>
        </div>
        {backupNotice && <div className="callout">{backupNotice}</div>}
      </div>

      <div className="filter-bar">
        <button
          type="button"
          className={`chip ${tab === 'lists' ? 'active' : ''}`}
          onClick={() => setTab('lists')}
        >
          自定义研究清单 ({store.state.researchLists.length})
        </button>
        <button
          type="button"
          className={`chip ${tab === 'notes' ? 'active' : ''}`}
          onClick={() => setTab('notes')}
        >
          我的研究笔记 ({store.state.notes.length})
        </button>
        <button
          type="button"
          className={`chip ${tab === 'bookmarks' ? 'active' : ''}`}
          onClick={() => setTab('bookmarks')}
        >
          已收藏企业与专题 ({store.state.bookmarkedCompanyIds.length + store.state.bookmarkedCaseIds.length})
        </button>
      </div>

      {/* Tab 1: Custom Research Lists */}
      {tab === 'lists' && (
        <div>
          <form onSubmit={handleCreateList} className="card card-tight" style={{ marginBottom: 16 }}>
            <div style={{ fontWeight: 700, fontSize: 14, color: 'var(--navy-900)', marginBottom: 8, display: 'flex', alignItems: 'center', gap: 6 }}>
              <FolderPlus size={16} color="#1D4ED8" /> 新建自定义研究清单
            </div>
            <div className="grid-3" style={{ gap: 10 }}>
              <input
                className="input"
                value={listName}
                onChange={(e) => setListName(e.target.value)}
                placeholder="清单名称（如：AI 算力链精读清单）"
                required
              />
              <input
                className="input"
                value={listDesc}
                onChange={(e) => setListDesc(e.target.value)}
                placeholder="研究目标或说明（选填）"
              />
              <button type="submit" className="btn btn-primary">
                <Plus size={15} /> 创建研究清单
              </button>
            </div>
          </form>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {store.state.researchLists.map((list) => {
              const doneCount = list.items.filter((i) => i.status === 'done').length;
              const pct = list.items.length ? Math.round((doneCount / list.items.length) * 100) : 0;
              return (
                <div key={list.id} className="card">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 10, marginBottom: 8 }}>
                    <div>
                      <h2 style={{ margin: '0 0 4px', fontSize: 17, color: 'var(--navy-900)' }}>{list.name}</h2>
                      {list.description && (
                        <p style={{ margin: 0, fontSize: 13.5, color: 'var(--ink-muted)' }}>{list.description}</p>
                      )}
                    </div>
                    <button
                      type="button"
                      className="btn btn-ghost btn-sm"
                      onClick={() => store.deleteResearchList(list.id)}
                      title="删除清单"
                    >
                      <Trash2 size={15} color="#BE123C" />
                    </button>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
                    <div className="progress-bar" style={{ flex: 1 }}>
                      <div className="progress-fill" style={{ width: `${pct}%` }} />
                    </div>
                    <span className="mono" style={{ fontSize: 12.5, color: 'var(--blue-700)', fontWeight: 700 }}>
                      已完成 {doneCount}/{list.items.length}
                    </span>
                  </div>

                  {/* Add Company to This List */}
                  <div style={{ display: 'flex', gap: 8, marginBottom: 12, maxWidth: 440 }}>
                    <select
                      className="select"
                      value={addCompanyMap[list.id] || ''}
                      onChange={(e) =>
                        setAddCompanyMap((prev) => ({ ...prev, [list.id]: e.target.value }))
                      }
                    >
                      <option value="">选择企业添加到本清单...</option>
                      {ALL_COMPANIES.filter(
                        (c) => !list.items.some((i) => i.companyId === c.id)
                      ).map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.nameZh} ({c.nameEn})
                        </option>
                      ))}
                    </select>
                    <button
                      type="button"
                      className="btn btn-soft btn-sm"
                      onClick={() => {
                        const cid = addCompanyMap[list.id];
                        if (!cid) return;
                        store.addCompanyToList(list.id, cid);
                        setAddCompanyMap((prev) => ({ ...prev, [list.id]: '' }));
                      }}
                    >
                      添加
                    </button>
                  </div>

                  {list.items.length === 0 ? (
                    <div style={{ fontSize: 13, color: 'var(--ink-muted)' }}>
                      该清单尚未加入企业，可从上方下拉菜单添加或在任意企业档案页点击「加入清单」。
                    </div>
                  ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                      {list.items.map((item) => {
                        const comp = getCompanyById(item.companyId);
                        if (!comp) return null;
                        return (
                          <div
                            key={item.companyId}
                            style={{
                              display: 'flex',
                              flexWrap: 'wrap',
                              justifyContent: 'space-between',
                              alignItems: 'center',
                              gap: 8,
                              padding: '9px 12px',
                              borderRadius: 8,
                              background: 'var(--surface-subtle)',
                              border: '1px solid var(--border-subtle)',
                            }}
                          >
                            <div>
                              <Link
                                to={`/company/${comp.id}`}
                                style={{ fontWeight: 700, color: 'var(--blue-700)', marginRight: 8 }}
                              >
                                {comp.nameZh}
                              </Link>
                              <span className="badge" style={{ fontSize: 11 }}>
                                {SECTOR_MAP[comp.sector].nameZh}
                              </span>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                              <select
                                className="select"
                                style={{ width: 'auto', padding: '4px 8px', fontSize: 12.5 }}
                                value={item.status}
                                onChange={(e) =>
                                  store.updateListItemStatus(
                                    list.id,
                                    item.companyId,
                                    e.target.value as ResearchItemStatus
                                  )
                                }
                              >
                                <option value="todo">待研究</option>
                                <option value="reading">研究中</option>
                                <option value="done">已完成</option>
                              </select>
                              <button
                                type="button"
                                className="btn btn-ghost btn-sm"
                                onClick={() => store.removeCompanyFromList(list.id, item.companyId)}
                                aria-label="移出清单"
                              >
                                <Trash2 size={14} />
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Tab 2: Research Notes */}
      {tab === 'notes' && (
        <div className="grid-2" style={{ alignItems: 'start' }}>
          <form onSubmit={handleCreateNote} className="card">
            <h2 style={{ margin: '0 0 12px', fontSize: 16.5, color: 'var(--navy-900)', display: 'flex', alignItems: 'center', gap: 6 }}>
              <PenLine size={16} color="#1D4ED8" /> 写一条新的商业研究笔记
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <input
                className="input"
                value={noteTitle}
                onChange={(e) => setNoteTitle(e.target.value)}
                placeholder="笔记标题"
              />
              <select
                className="select"
                value={noteCompanyId}
                onChange={(e) => setNoteCompanyId(e.target.value)}
              >
                <option value="">关联企业（可选）</option>
                {ALL_COMPANIES.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.nameZh} ({c.nameEn})
                  </option>
                ))}
              </select>
              <textarea
                className="textarea"
                rows={5}
                value={noteContent}
                onChange={(e) => setNoteContent(e.target.value)}
                placeholder="记录你的核心观察：商业模式拆解、财报疑问、竞品差异或投资反思..."
                required
              />
              <input
                className="input"
                value={noteTags}
                onChange={(e) => setNoteTags(e.target.value)}
                placeholder="标签（用逗号分隔，例如：护城河, 定价权, 供应链）"
              />
              <button type="submit" className="btn btn-primary">
                保存到本地笔记库
              </button>
            </div>
          </form>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {store.state.notes.length === 0 ? (
              <div className="empty-state">还没有研究笔记，在左侧记下你的第一条商业洞察吧。</div>
            ) : (
              store.state.notes.map((n) => (
                <div key={n.id} className="card card-tight">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8, marginBottom: 6 }}>
                    <div>
                      <strong style={{ fontSize: 15, color: 'var(--navy-900)' }}>{n.title}</strong>
                      <div style={{ fontSize: 12, color: 'var(--ink-muted)', marginTop: 2 }}>
                        <span className="mono">{n.updatedAt}</span>
                        {n.companyId && (
                          <>
                            {' · '}
                            <Link to={`/company/${n.companyId}`} style={{ color: 'var(--blue-700)', fontWeight: 600 }}>
                              关联企业：{n.companyName || n.companyId}
                            </Link>
                          </>
                        )}
                      </div>
                    </div>
                    <button
                      type="button"
                      className="btn btn-ghost btn-sm"
                      onClick={() => store.deleteNote(n.id)}
                      aria-label="删除笔记"
                    >
                      <Trash2 size={14} color="#BE123C" />
                    </button>
                  </div>
                  <p style={{ margin: '0 0 8px', fontSize: 13.5, color: 'var(--ink-secondary)', whiteSpace: 'pre-wrap' }}>
                    {n.content}
                  </p>
                  {n.tags.length > 0 && (
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
                      {n.tags.map((t) => (
                        <span key={t} className="badge badge-blue" style={{ fontSize: 11 }}>
                          #{t}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* Tab 3: Bookmarks */}
      {tab === 'bookmarks' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div>
            <h2 style={{ fontSize: 16.5, color: 'var(--navy-900)', margin: '0 0 10px' }}>
              已收藏企业 ({store.state.bookmarkedCompanyIds.length})
            </h2>
            {store.state.bookmarkedCompanyIds.length === 0 ? (
              <div className="empty-state">暂无收藏企业，去企业数据库星标你关注的公司吧。</div>
            ) : (
              <div className="grid-3">
                {store.state.bookmarkedCompanyIds.map((cid) => {
                  const c = getCompanyById(cid);
                  if (!c) return null;
                  return (
                    <div key={cid} className="card card-tight" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <Link to={`/company/${c.id}`} style={{ fontWeight: 800, color: 'var(--blue-700)' }}>
                          {c.nameZh}
                        </Link>
                        <button
                          type="button"
                          className="btn btn-ghost btn-sm"
                          onClick={() => store.toggleCompanyBookmark(c.id)}
                          aria-label="取消收藏"
                        >
                          <Bookmark size={14} fill="currentColor" color="#1D4ED8" />
                        </button>
                      </div>
                      <div style={{ fontSize: 13, color: 'var(--ink-secondary)' }}>{c.basicInfo.oneLiner}</div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          <div>
            <h2 style={{ fontSize: 16.5, color: 'var(--navy-900)', margin: '0 0 10px' }}>
              已收藏商业专题 ({store.state.bookmarkedCaseIds.length})
            </h2>
            {store.state.bookmarkedCaseIds.length === 0 ? (
              <div className="empty-state">暂无收藏专题。</div>
            ) : (
              <div className="grid-2">
                {store.state.bookmarkedCaseIds.map((csId) => {
                  const cs = CASE_STUDIES.find((item) => item.id === csId);
                  if (!cs) return null;
                  return (
                    <Link key={csId} to={`/cases?id=${cs.id}`} className="card card-tight card-interactive">
                      <div style={{ fontWeight: 700, color: 'var(--navy-900)', marginBottom: 4 }}>{cs.title}</div>
                      <div style={{ fontSize: 13, color: 'var(--ink-muted)' }}>{cs.subtitle}</div>
                    </Link>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
