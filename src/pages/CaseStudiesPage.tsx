import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { BookOpen, Bookmark, CheckCircle2, FileText } from 'lucide-react';
import { CASE_STUDIES } from '../data/caseStudies';
import { getCompanyById } from '../data/companies';
import { COURSE_MAP } from '../data/courses';
import { WorkspaceStore } from '../store/useWorkspaceStore';

interface CaseStudiesPageProps {
  store: WorkspaceStore;
}

export const CaseStudiesPage: React.FC<CaseStudiesPageProps> = ({ store }) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const paramId = searchParams.get('id');
  const [activeId, setActiveId] = useState(
    paramId && CASE_STUDIES.some((c) => c.id === paramId) ? paramId : CASE_STUDIES[0].id
  );

  useEffect(() => {
    if (paramId && CASE_STUDIES.some((c) => c.id === paramId)) {
      setActiveId(paramId);
    }
  }, [paramId]);

  const active = CASE_STUDIES.find((c) => c.id === activeId) || CASE_STUDIES[0];
  const isStarred = store.state.bookmarkedCaseIds.includes(active.id);

  const selectCase = (id: string) => {
    setActiveId(id);
    setSearchParams({ id }, { replace: true });
  };

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">深度商业案例专题 ({CASE_STUDIES.length})</h1>
        <p className="page-subtitle">
          横向穿透单一公司视角，以经典商战、行业周期与失败复盘为核心，看清底层商业规律。
        </p>
      </div>

      <div className="filter-bar">
        {CASE_STUDIES.map((cs) => (
          <button
            key={cs.id}
            type="button"
            className={`chip ${cs.id === active.id ? 'active' : ''}`}
            onClick={() => selectCase(cs.id)}
          >
            {cs.title.split('：')[0]}
          </button>
        ))}
      </div>

      <article className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 10, marginBottom: 12 }}>
          <div>
            <div style={{ display: 'flex', gap: 8, marginBottom: 8 }}>
              <span className="badge badge-navy">{active.category}</span>
              <span className="badge badge-blue">{active.readingMinutes} 分钟深度研读</span>
              <span className="badge mono">更新于 {active.updatedAt}</span>
            </div>
            <h2 style={{ margin: '0 0 6px', fontSize: 21, color: 'var(--navy-900)' }}>{active.title}</h2>
            <p style={{ margin: 0, color: 'var(--ink-muted)', fontSize: 14.5 }}>{active.subtitle}</p>
          </div>
          <button
            type="button"
            className={`btn btn-sm ${isStarred ? 'btn-soft' : 'btn-secondary'}`}
            onClick={() => store.toggleCaseBookmark(active.id)}
          >
            <Bookmark size={14} fill={isStarred ? 'currentColor' : 'none'} />
            {isStarred ? '已收藏专题' : '收藏专题'}
          </button>
        </div>

        <div className="callout" style={{ marginBottom: 18 }}>
          <strong>本专题核心研究问题：</strong>
          {active.coreQuestion}
        </div>

        {/* Involved Companies */}
        <div style={{ marginBottom: 18 }}>
          <div style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--ink-muted)', marginBottom: 6 }}>
            涉及企业档案（点击直达）
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
            {active.involvedCompanyIds.map((cid) => {
              const comp = getCompanyById(cid);
              if (!comp) return null;
              return (
                <Link key={cid} to={`/company/${cid}`} className="badge badge-blue" style={{ padding: '4px 10px' }}>
                  {comp.nameZh} ({comp.ticker})
                </Link>
              );
            })}
          </div>
        </div>

        {/* Sections */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginBottom: 18 }}>
          {active.sections.map((sec) => (
            <div key={sec.heading} className="bmc-block" style={{ background: '#FFFFFF' }}>
              <h3 style={{ margin: '0 0 8px', fontSize: 16, color: 'var(--navy-900)' }}>{sec.heading}</h3>
              <p style={{ fontSize: 14.5, color: 'var(--ink-secondary)', marginBottom: sec.keyFact ? 10 : 0 }}>
                {sec.body}
              </p>
              {sec.keyFact && (
                <div className="callout" style={{ fontSize: 13 }}>
                  {sec.keyFact}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Optional Comparison Table */}
        {active.comparisonTable && (
          <div style={{ marginBottom: 18 }}>
            <h3 style={{ fontSize: 15.5, color: 'var(--navy-900)', margin: '0 0 8px' }}>
              核心结构对照表
            </h3>
            <div className="table-wrap">
              <table className="terminal-table">
                <thead>
                  <tr>
                    {active.comparisonTable.headers.map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {active.comparisonTable.rows.map((row, rIdx) => (
                    <tr key={rIdx}>
                      {row.map((cell, cIdx) => (
                        <td key={cIdx} style={{ fontWeight: cIdx === 0 ? 700 : 400 }}>
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Key Takeaways */}
        <div className="bmc-block" style={{ background: 'var(--emerald-50)', borderColor: '#A7F3D0', marginBottom: 16 }}>
          <div style={{ fontWeight: 700, color: 'var(--emerald-700)', marginBottom: 8, display: 'flex', alignItems: 'center', gap: 6 }}>
            <CheckCircle2 size={16} /> 专题核心商业启示
          </div>
          <ul style={{ margin: 0, paddingLeft: 18, color: 'var(--ink-primary)' }}>
            {active.takeaways.map((t) => (
              <li key={t} style={{ marginBottom: 4 }}>
                {t}
              </li>
            ))}
          </ul>
        </div>

        {/* Related Courses & Sources */}
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 12, alignItems: 'center', paddingTop: 12, borderTop: '1px solid var(--border-subtle)' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, alignItems: 'center' }}>
            <span style={{ fontSize: 12.5, color: 'var(--ink-muted)', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
              <BookOpen size={13} /> 关联课程：
            </span>
            {active.relatedCourseIds.map((cid) => {
              const course = COURSE_MAP[cid];
              if (!course) return null;
              return (
                <Link key={cid} to={`/courses?id=${cid}`} className="badge badge-blue">
                  {course.titleZh.split('：')[0]}
                </Link>
              );
            })}
          </div>
          <div style={{ fontSize: 12, color: 'var(--ink-muted)', display: 'inline-flex', alignItems: 'center', gap: 5 }}>
            <FileText size={13} /> 来源：{active.sources.join(' · ')}
          </div>
        </div>
      </article>
    </div>
  );
};
