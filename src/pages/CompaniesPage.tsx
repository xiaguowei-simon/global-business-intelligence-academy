import React, { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  Bookmark,
  Building2,
  GitCompare,
  LayoutGrid,
  List,
  Search,
  SlidersHorizontal,
} from 'lucide-react';
import { ALL_COMPANIES } from '../data/companies';
import { SECTORS, SECTOR_MAP } from '../data/sectors';
import { ListingStatus, MoatType, SectorId } from '../types/domain';
import { WorkspaceStore } from '../store/useWorkspaceStore';

interface CompaniesPageProps {
  store: WorkspaceStore;
}

const ALL_MOATS: MoatType[] = [
  '品牌溢价',
  '网络效应',
  '规模经济',
  '转换成本',
  '技术专利',
  '生态锁定',
  '供应链效率',
  '特许稀缺',
];

export const CompaniesPage: React.FC<CompaniesPageProps> = ({ store }) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialSector = (searchParams.get('sector') as SectorId | 'all') || 'all';

  const [sectorFilter, setSectorFilter] = useState<SectorId | 'all'>(initialSector);
  const [listingFilter, setListingFilter] = useState<ListingStatus | 'all'>('all');
  const [moatFilter, setMoatFilter] = useState<MoatType | 'all'>('all');
  const [query, setQuery] = useState('');
  const [viewMode, setViewMode] = useState<'cards' | 'table'>('cards');

  const handleSectorChange = (val: SectorId | 'all') => {
    setSectorFilter(val);
    if (val === 'all') {
      searchParams.delete('sector');
    } else {
      searchParams.set('sector', val);
    }
    setSearchParams(searchParams, { replace: true });
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ALL_COMPANIES.filter((c) => {
      if (sectorFilter !== 'all') {
        const matchesSector =
          c.sector === sectorFilter ||
          (c.secondarySectors && c.secondarySectors.includes(sectorFilter));
        if (!matchesSector) return false;
      }
      if (listingFilter !== 'all' && c.listingStatus !== listingFilter) return false;
      if (moatFilter !== 'all' && !c.competitiveAdvantages.moats.includes(moatFilter)) return false;
      if (q) {
        const hay = [
          c.nameZh,
          c.nameEn,
          c.ticker,
          c.country,
          c.headquarters,
          c.basicInfo.oneLiner,
          c.businessModel.archetype,
          c.founders.names.join(' '),
        ]
          .join(' ')
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [sectorFilter, listingFilter, moatFilter, query]);

  const listingLabel = (status: ListingStatus) => {
    if (status === 'public') return '上市公司';
    if (status === 'private') return '非上市 / 私有';
    return '集团子公司/核心品牌';
  };

  return (
    <div>
      <div className="page-header">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
          <div>
            <h1 className="page-title">全球企业研究数据库 ({ALL_COMPANIES.length})</h1>
            <p className="page-subtitle">
              按行业分类、护城河类型与上市状态精准筛选，点击任意企业进入完整 17 项深度研究档案。
            </p>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button
              type="button"
              className={`btn btn-sm ${viewMode === 'cards' ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => setViewMode('cards')}
            >
              <LayoutGrid size={14} /> 研报卡片
            </button>
            <button
              type="button"
              className={`btn btn-sm ${viewMode === 'table' ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => setViewMode('table')}
            >
              <List size={14} /> 终端表格
            </button>
          </div>
        </div>
      </div>

      {/* Sector Chips */}
      <div className="filter-bar">
        <button
          type="button"
          className={`chip ${sectorFilter === 'all' ? 'active' : ''}`}
          onClick={() => handleSectorChange('all')}
        >
          全部行业 ({ALL_COMPANIES.length})
        </button>
        {SECTORS.map((s) => {
          const count = ALL_COMPANIES.filter(
            (c) => c.sector === s.id || c.secondarySectors?.includes(s.id)
          ).length;
          return (
            <button
              key={s.id}
              type="button"
              className={`chip ${sectorFilter === s.id ? 'active' : ''}`}
              onClick={() => handleSectorChange(s.id)}
            >
              {s.nameZh} ({count})
            </button>
          );
        })}
      </div>

      {/* Search & Advanced Filters */}
      <div className="card card-tight" style={{ marginBottom: 16 }}>
        <div className="grid-3" style={{ gap: 10 }}>
          <div style={{ position: 'relative' }}>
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
              placeholder="搜索企业名、代码、国家、创始人或商业模式..."
            />
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <SlidersHorizontal size={15} color="#64748B" style={{ flexShrink: 0 }} />
            <select
              className="select"
              value={moatFilter}
              onChange={(e) => setMoatFilter(e.target.value as MoatType | 'all')}
              aria-label="按核心护城河筛选"
            >
              <option value="all">全部护城河类型</option>
              {ALL_MOATS.map((m) => (
                <option key={m} value={m}>
                  护城河：{m}
                </option>
              ))}
            </select>
          </div>

          <select
            className="select"
            value={listingFilter}
            onChange={(e) => setListingFilter(e.target.value as ListingStatus | 'all')}
            aria-label="按上市状态筛选"
          >
            <option value="all">全部公司形态</option>
            <option value="public">上市公司</option>
            <option value="private">非上市 / 私有 / 基金会</option>
            <option value="subsidiary">集团核心子公司品牌</option>
          </select>
        </div>

        <div
          style={{
            marginTop: 10,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            fontSize: 12.5,
            color: 'var(--ink-muted)',
          }}
        >
          <span>
            当前匹配 <strong style={{ color: 'var(--navy-900)' }}>{filtered.length}</strong> 家企业
          </span>
          {(sectorFilter !== 'all' || listingFilter !== 'all' || moatFilter !== 'all' || query) && (
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={() => {
                handleSectorChange('all');
                setListingFilter('all');
                setMoatFilter('all');
                setQuery('');
              }}
            >
              重置筛选条件
            </button>
          )}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="empty-state">
          <Building2 size={28} style={{ marginBottom: 8, opacity: 0.5 }} />
          <div>没有符合当前组合条件的企业，请放宽筛选条件再试。</div>
        </div>
      ) : viewMode === 'table' ? (
        <div className="table-wrap">
          <table className="terminal-table">
            <thead>
              <tr>
                <th>企业名称 / 代码</th>
                <th>行业</th>
                <th>总部与创立</th>
                <th>商业模式原型</th>
                <th>核心护城河</th>
                <th>操作</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((c) => {
                const isStarred = store.state.bookmarkedCompanyIds.includes(c.id);
                const inCompare = store.state.compareCompanyIds.includes(c.id);
                return (
                  <tr key={c.id}>
                    <td>
                      <Link to={`/company/${c.id}`} style={{ fontWeight: 700, color: 'var(--blue-700)' }}>
                        {c.nameZh}
                      </Link>
                      <div style={{ fontSize: 12, color: 'var(--ink-muted)' }}>
                        {c.nameEn} · <span className="mono">{c.ticker}</span>
                      </div>
                    </td>
                    <td>
                      <span className="badge badge-blue">{SECTOR_MAP[c.sector].nameZh}</span>
                    </td>
                    <td>
                      <div style={{ fontSize: 13 }}>{c.country}</div>
                      <div className="mono" style={{ fontSize: 12, color: 'var(--ink-muted)' }}>
                        Est. {c.foundedYear}
                      </div>
                    </td>
                    <td style={{ maxWidth: 230, fontSize: 13 }}>{c.businessModel.archetype}</td>
                    <td>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
                        {c.competitiveAdvantages.moats.slice(0, 3).map((m) => (
                          <span key={m} className="badge" style={{ fontSize: 11 }}>
                            {m}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td>
                      <div style={{ display: 'flex', gap: 6 }}>
                        <button
                          type="button"
                          className={`btn btn-sm ${inCompare ? 'btn-primary' : 'btn-secondary'}`}
                          onClick={() => store.toggleCompareCompany(c.id)}
                          title="加入/移出横向对比"
                        >
                          <GitCompare size={13} />
                        </button>
                        <button
                          type="button"
                          className={`btn btn-sm ${isStarred ? 'btn-soft' : 'btn-secondary'}`}
                          onClick={() => store.toggleCompanyBookmark(c.id)}
                          title="收藏企业"
                        >
                          <Bookmark size={13} fill={isStarred ? 'currentColor' : 'none'} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="grid-3">
          {filtered.map((c) => {
            const isStarred = store.state.bookmarkedCompanyIds.includes(c.id);
            const inCompare = store.state.compareCompanyIds.includes(c.id);
            return (
              <div
                key={c.id}
                className="card card-tight card-interactive"
                style={{ display: 'flex', flexDirection: 'column', gap: 10 }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8 }}>
                  <Link to={`/company/${c.id}`} style={{ minWidth: 0 }}>
                    <div style={{ fontWeight: 800, fontSize: 16, color: 'var(--navy-900)' }}>
                      {c.nameZh}
                    </div>
                    <div style={{ fontSize: 12.5, color: 'var(--ink-muted)' }}>
                      {c.nameEn} · <span className="mono">{c.foundedYear}</span>
                    </div>
                  </Link>
                  <span className="badge badge-blue mono" style={{ flexShrink: 0 }}>
                    {c.ticker}
                  </span>
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
                  <span className="badge badge-navy" style={{ fontSize: 11 }}>
                    {SECTOR_MAP[c.sector].nameZh}
                  </span>
                  <span className="badge" style={{ fontSize: 11 }}>
                    {c.country}
                  </span>
                  <span className="badge" style={{ fontSize: 11 }}>
                    {listingLabel(c.listingStatus)}
                  </span>
                </div>

                <p style={{ margin: 0, fontSize: 13.5, color: 'var(--ink-secondary)', flex: 1 }}>
                  {c.basicInfo.oneLiner}
                </p>

                <div
                  style={{
                    fontSize: 12,
                    color: 'var(--ink-muted)',
                    background: 'var(--surface-subtle)',
                    padding: '7px 9px',
                    borderRadius: 7,
                  }}
                >
                  <strong style={{ color: 'var(--navy-900)' }}>模式：</strong>
                  {c.businessModel.archetype}
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
                  {c.competitiveAdvantages.moats.map((m) => (
                    <span key={m} className="badge badge-blue" style={{ fontSize: 11 }}>
                      {m}
                    </span>
                  ))}
                </div>

                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    paddingTop: 8,
                    borderTop: '1px solid var(--border-subtle)',
                    gap: 6,
                  }}
                >
                  <Link to={`/company/${c.id}`} className="btn btn-primary btn-sm">
                    查看 17 项档案
                  </Link>
                  <div style={{ display: 'flex', gap: 6 }}>
                    <button
                      type="button"
                      className={`btn btn-sm ${inCompare ? 'btn-soft' : 'btn-secondary'}`}
                      onClick={() => store.toggleCompareCompany(c.id)}
                    >
                      <GitCompare size={13} />
                      {inCompare ? '已选对比' : '对比'}
                    </button>
                    <button
                      type="button"
                      className={`btn btn-sm ${isStarred ? 'btn-soft' : 'btn-secondary'}`}
                      onClick={() => store.toggleCompanyBookmark(c.id)}
                      aria-label="收藏企业"
                    >
                      <Bookmark size={13} fill={isStarred ? 'currentColor' : 'none'} />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
