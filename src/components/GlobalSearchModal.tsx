import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BookOpen, Building2, FileText, Search, Users, X } from 'lucide-react';
import { runGlobalSearch } from '../utils/search';
import { SECTOR_MAP } from '../data/sectors';

interface GlobalSearchModalProps {
  open: boolean;
  onClose: () => void;
}

export const GlobalSearchModal: React.FC<GlobalSearchModalProps> = ({ open, onClose }) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 30);
    } else {
      setQuery('');
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const results = useMemo(() => runGlobalSearch(query), [query]);
  const totalCount =
    results.companies.length +
    results.courses.length +
    results.cases.length +
    results.founders.length;

  if (!open) return null;

  const go = (path: string) => {
    navigate(path);
    onClose();
  };

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label="全局搜索">
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            padding: '12px 16px',
            borderBottom: '1px solid var(--border-subtle)',
          }}
        >
          <Search size={18} color="#1D4ED8" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="搜索 100+ 企业（如 Apple、爱马仕、TSMC）、商业术语（毛利率、护城河）、创始人或专题..."
            style={{
              flex: 1,
              border: 'none',
              outline: 'none',
              fontSize: 15,
              background: 'transparent',
              color: 'var(--ink-primary)',
            }}
          />
          <button type="button" className="btn btn-ghost btn-sm" onClick={onClose} aria-label="关闭搜索">
            <X size={17} />
          </button>
        </div>

        <div style={{ overflowY: 'auto', padding: '12px 16px 18px' }}>
          {totalCount === 0 ? (
            <div className="empty-state" style={{ margin: '10px 0' }}>
              未找到与「{query}」匹配的条目，试试输入企业代码（如 AAPL / LVMH / BYD）或商业术语（如 护城河 / 现金流）。
            </div>
          ) : (
            <>
              {results.companies.length > 0 && (
                <div style={{ marginBottom: 16 }}>
                  <div className="sidebar-group-label" style={{ paddingLeft: 2 }}>
                    <Building2 size={12} style={{ verticalAlign: -1, marginRight: 5 }} />
                    {query ? `匹配企业 (${results.companies.length})` : '精选重点企业'}
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                    {results.companies.map((c) => (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => go(`/company/${c.id}`)}
                        style={{
                          textAlign: 'left',
                          padding: '9px 12px',
                          borderRadius: 8,
                          border: '1px solid var(--border-subtle)',
                          background: 'var(--surface-subtle)',
                          cursor: 'pointer',
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          gap: 10,
                        }}
                      >
                        <div style={{ minWidth: 0 }}>
                          <div style={{ fontWeight: 700, fontSize: 14, color: 'var(--navy-900)' }}>
                            {c.nameZh}{' '}
                            <span style={{ fontWeight: 500, color: 'var(--ink-muted)' }}>
                              {c.nameEn}
                            </span>
                          </div>
                          <div
                            style={{
                              fontSize: 12.5,
                              color: 'var(--ink-muted)',
                              whiteSpace: 'nowrap',
                              overflow: 'hidden',
                              textOverflow: 'ellipsis',
                              maxWidth: 460,
                            }}
                          >
                            {c.basicInfo.oneLiner}
                          </div>
                        </div>
                        <span className="badge badge-blue mono" style={{ flexShrink: 0 }}>
                          {SECTOR_MAP[c.sector].nameZh}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {results.courses.length > 0 && (
                <div style={{ marginBottom: 16 }}>
                  <div className="sidebar-group-label" style={{ paddingLeft: 2 }}>
                    <BookOpen size={12} style={{ verticalAlign: -1, marginRight: 5 }} />
                    商业基础课程 ({results.courses.length})
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                    {results.courses.map((course) => (
                      <button
                        key={course.id}
                        type="button"
                        onClick={() => go(`/courses?id=${course.id}`)}
                        style={{
                          textAlign: 'left',
                          padding: '8px 12px',
                          borderRadius: 8,
                          border: '1px solid var(--border-subtle)',
                          background: '#fff',
                          cursor: 'pointer',
                        }}
                      >
                        <div style={{ fontWeight: 700, fontSize: 13.5, color: 'var(--blue-700)' }}>
                          {course.titleZh}
                        </div>
                        <div style={{ fontSize: 12.5, color: 'var(--ink-muted)' }}>
                          {course.oneLineSummary}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {results.cases.length > 0 && (
                <div style={{ marginBottom: 16 }}>
                  <div className="sidebar-group-label" style={{ paddingLeft: 2 }}>
                    <FileText size={12} style={{ verticalAlign: -1, marginRight: 5 }} />
                    商业案例专题 ({results.cases.length})
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                    {results.cases.map((cs) => (
                      <button
                        key={cs.id}
                        type="button"
                        onClick={() => go(`/cases?id=${cs.id}`)}
                        style={{
                          textAlign: 'left',
                          padding: '8px 12px',
                          borderRadius: 8,
                          border: '1px solid var(--border-subtle)',
                          background: '#fff',
                          cursor: 'pointer',
                        }}
                      >
                        <div style={{ fontWeight: 700, fontSize: 13.5, color: 'var(--navy-900)' }}>
                          {cs.title}
                        </div>
                        <div style={{ fontSize: 12.5, color: 'var(--ink-muted)' }}>{cs.subtitle}</div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {results.founders.length > 0 && (
                <div>
                  <div className="sidebar-group-label" style={{ paddingLeft: 2 }}>
                    <Users size={12} style={{ verticalAlign: -1, marginRight: 5 }} />
                    创始人档案 ({results.founders.length})
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                    {results.founders.map((f) => (
                      <button
                        key={f.id}
                        type="button"
                        onClick={() => go(`/founders?id=${f.id}`)}
                        style={{
                          textAlign: 'left',
                          padding: '8px 12px',
                          borderRadius: 8,
                          border: '1px solid var(--border-subtle)',
                          background: '#fff',
                          cursor: 'pointer',
                          display: 'flex',
                          justifyContent: 'space-between',
                          gap: 8,
                        }}
                      >
                        <div>
                          <div style={{ fontWeight: 700, fontSize: 13.5 }}>
                            {f.nameZh} <span style={{ color: 'var(--ink-muted)' }}>{f.nameEn}</span>
                          </div>
                          <div style={{ fontSize: 12.5, color: 'var(--ink-muted)' }}>{f.roleSummary}</div>
                        </div>
                        <span className="badge">{f.companyNames[0]}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};
