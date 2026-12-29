import React, { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, Users } from 'lucide-react';
import { FOUNDERS } from '../data/founders';
import { getCompanyById } from '../data/companies';

export const FoundersPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const focusId = searchParams.get('id');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = FOUNDERS.filter((f) => {
      if (!q) return true;
      const hay = `${f.nameZh} ${f.nameEn} ${f.companyNames.join(' ')} ${f.roleSummary} ${f.signatureDecision}`.toLowerCase();
      return hay.includes(q);
    });
    if (focusId && !q) {
      return [...list].sort((a, b) => (a.id === focusId ? -1 : b.id === focusId ? 1 : 0));
    }
    return list;
  }, [query, focusId]);

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">全球商业创始人档案库 ({FOUNDERS.length})</h1>
        <p className="page-subtitle">
          好企业往往是创始人思维方式与关键抉择的长期投射：拆解 30+ 位商业领袖的决定性时刻。
        </p>
      </div>

      <div className="card card-tight" style={{ marginBottom: 16 }}>
        <div style={{ position: 'relative', maxWidth: 460 }}>
          <Search
            size={16}
            color="#64748B"
            style={{ position: 'absolute', left: 11, top: '50%', transform: 'translateY(-50%)' }}
          />
          <input
            className="input"
            style={{ paddingLeft: 34 }}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="搜索创始人姓名、企业名或管理关键词..."
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="empty-state">
          <Users size={26} style={{ opacity: 0.5, marginBottom: 8 }} />
          <div>未找到匹配的创始人档案。</div>
        </div>
      ) : (
        <div className="grid-2">
          {filtered.map((f) => (
            <article
              key={f.id}
              className="card"
              style={{
                borderColor: focusId === f.id ? 'var(--blue-600)' : undefined,
                display: 'flex',
                flexDirection: 'column',
                gap: 10,
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8 }}>
                <div>
                  <h2 style={{ margin: '0 0 2px', fontSize: 17, color: 'var(--navy-900)' }}>
                    {f.nameZh}
                  </h2>
                  <div style={{ fontSize: 12.5, color: 'var(--ink-muted)' }}>
                    {f.nameEn} · {f.nationality} · <span className="mono">{f.era}</span>
                  </div>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, justifyContent: 'flex-end' }}>
                  {f.companyIds.map((cid, idx) => {
                    const exists = getCompanyById(cid);
                    return exists ? (
                      <Link key={cid} to={`/company/${cid}`} className="badge badge-blue">
                        {f.companyNames[idx] || exists.nameZh}
                      </Link>
                    ) : (
                      <span key={cid} className="badge">
                        {f.companyNames[idx] || cid}
                      </span>
                    );
                  })}
                </div>
              </div>

              <div className="callout" style={{ fontSize: 13 }}>
                {f.roleSummary}
              </div>

              <p style={{ margin: 0, fontSize: 13.5, color: 'var(--ink-secondary)' }}>
                <strong>创立背景：</strong>
                {f.background}
              </p>
              <p style={{ margin: 0, fontSize: 13.5, color: 'var(--ink-secondary)' }}>
                <strong>决定性战略抉择：</strong>
                {f.signatureDecision}
              </p>
              <p style={{ margin: 0, fontSize: 13.5, color: 'var(--ink-secondary)' }}>
                <strong>管理风格：</strong>
                {f.managementStyle}
              </p>
              <p style={{ margin: 0, fontSize: 13.5, color: 'var(--navy-900)', fontWeight: 500 }}>
                <strong>商业遗产：</strong>
                {f.businessLegacy}
              </p>
              <div style={{ fontSize: 11.5, color: 'var(--ink-muted)', marginTop: 'auto', paddingTop: 6, borderTop: '1px solid var(--border-subtle)' }}>
                来源：{f.sourceNote}
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
};
