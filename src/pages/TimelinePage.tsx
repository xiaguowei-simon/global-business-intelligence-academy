import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Clock } from 'lucide-react';
import { ALL_COMPANIES } from '../data/companies';
import { SECTORS, SECTOR_MAP } from '../data/sectors';
import { SectorId } from '../types/domain';

interface TimelineEventRow {
  year: number;
  companyId: string;
  companyNameZh: string;
  ticker: string;
  sector: SectorId;
  event: string;
  significance: string;
}

const ERAS = [
  { id: 'all', label: '全部年代' },
  { id: 'pre1950', label: '1950 年前（百年基业）' },
  { id: '1950-1989', label: '1950–1989（消费与PC崛起）' },
  { id: '1990-2009', label: '1990–2009（互联网与全球化）' },
  { id: '2010-2019', label: '2010–2019（移动与云爆发）' },
  { id: '2020plus', label: '2020 至今（AI 与新能源重塑）' },
] as const;

export const TimelinePage: React.FC = () => {
  const [sector, setSector] = useState<SectorId | 'all'>('all');
  const [era, setEra] = useState<(typeof ERAS)[number]['id']>('all');
  const [search, setSearch] = useState('');

  const allEvents = useMemo<TimelineEventRow[]>(() => {
    const rows: TimelineEventRow[] = [];
    for (const c of ALL_COMPANIES) {
      for (const h of c.history) {
        rows.push({
          year: h.year,
          companyId: c.id,
          companyNameZh: c.nameZh,
          ticker: c.ticker,
          sector: c.sector,
          event: h.event,
          significance: h.significance,
        });
      }
    }
    return rows.sort((a, b) => b.year - a.year);
  }, []);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return allEvents.filter((row) => {
      if (sector !== 'all' && row.sector !== sector) return false;
      if (era === 'pre1950' && row.year >= 1950) return false;
      if (era === '1950-1989' && (row.year < 1950 || row.year > 1989)) return false;
      if (era === '1990-2009' && (row.year < 1990 || row.year > 2009)) return false;
      if (era === '2010-2019' && (row.year < 2010 || row.year > 2019)) return false;
      if (era === '2020plus' && row.year < 2020) return false;
      if (q) {
        const hay = `${row.year} ${row.companyNameZh} ${row.event} ${row.significance}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [allEvents, sector, era, search]);

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">全球企业百年商业时间轴</h1>
        <p className="page-subtitle">
          聚合全库 {ALL_COMPANIES.length} 家企业共 {allEvents.length} 个关键历史里程碑，按年代纵览全球商业演进脉络。
        </p>
      </div>

      <div className="filter-bar">
        {ERAS.map((e) => (
          <button
            key={e.id}
            type="button"
            className={`chip ${era === e.id ? 'active' : ''}`}
            onClick={() => setEra(e.id)}
          >
            {e.label}
          </button>
        ))}
      </div>

      <div className="card card-tight" style={{ marginBottom: 16 }}>
        <div className="grid-2" style={{ gap: 10 }}>
          <input
            className="input"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="搜索年份（如 2007）、企业名或关键事件（如 iPhone、EUV、收购）..."
          />
          <select
            className="select"
            value={sector}
            onChange={(e) => setSector(e.target.value as SectorId | 'all')}
            aria-label="按行业筛选时间轴"
          >
            <option value="all">全部行业里程碑</option>
            {SECTORS.map((s) => (
              <option key={s.id} value={s.id}>
                {s.nameZh}
              </option>
            ))}
          </select>
        </div>
        <div style={{ marginTop: 8, fontSize: 12.5, color: 'var(--ink-muted)' }}>
          当前展示 <strong>{Math.min(filtered.length, 120)}</strong> / 共匹配 {filtered.length} 条历史节点（按时间倒序）
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="empty-state">
          <Clock size={26} style={{ opacity: 0.5, marginBottom: 8 }} />
          <div>未找到匹配的时间轴事件。</div>
        </div>
      ) : (
        <div className="card">
          <div className="timeline-list">
            {filtered.slice(0, 120).map((item, idx) => (
              <div key={`${item.companyId}-${item.year}-${idx}`} className="timeline-item">
                <span className="timeline-dot" />
                <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                  <span className="badge badge-navy mono">{item.year}</span>
                  <Link
                    to={`/company/${item.companyId}`}
                    style={{ fontWeight: 800, color: 'var(--blue-700)', fontSize: 14.5 }}
                  >
                    {item.companyNameZh}
                  </Link>
                  <span className="badge badge-blue" style={{ fontSize: 11 }}>
                    {SECTOR_MAP[item.sector].nameZh}
                  </span>
                  <strong style={{ color: 'var(--navy-900)', fontSize: 14 }}>{item.event}</strong>
                </div>
                <p style={{ margin: 0, fontSize: 13.5, color: 'var(--ink-secondary)' }}>
                  {item.significance}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
