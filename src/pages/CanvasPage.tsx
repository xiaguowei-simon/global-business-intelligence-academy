import React, { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, BookOpen, LayoutGrid } from 'lucide-react';
import { ALL_COMPANIES, getCompanyById } from '../data/companies';
import { SECTOR_MAP } from '../data/sectors';

export const CanvasPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialId = searchParams.get('company') || 'apple';
  const [selectedId, setSelectedId] = useState(
    getCompanyById(initialId) ? initialId : ALL_COMPANIES[0].id
  );

  const company = getCompanyById(selectedId) || ALL_COMPANIES[0];

  const handleSelect = (id: string) => {
    setSelectedId(id);
    setSearchParams({ company: id }, { replace: true });
  };

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">商业模式画布工作台 (Business Model Canvas)</h1>
        <p className="page-subtitle">
          用经典的亚历山大·奥斯特瓦德 9 格画布，一屏看透任意一家全球企业的价值创造、交付与变现闭环。
        </p>
      </div>

      <div className="card card-tight" style={{ marginBottom: 16 }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flex: 1, minWidth: 260 }}>
            <LayoutGrid size={18} color="#1D4ED8" />
            <select
              className="select"
              value={company.id}
              onChange={(e) => handleSelect(e.target.value)}
              aria-label="选择要拆解商业模式画布的企业"
            >
              {ALL_COMPANIES.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.nameZh} ({c.nameEn}) · {SECTOR_MAP[c.sector].nameZh}
                </option>
              ))}
            </select>
          </div>

          <div style={{ display: 'flex', gap: 8 }}>
            <Link to={`/company/${company.id}`} className="btn btn-primary btn-sm">
              进入完整 17 维档案 <ArrowRight size={14} />
            </Link>
            <Link to="/courses?id=business-model" className="btn btn-soft btn-sm">
              <BookOpen size={14} /> 学习画布方法论
            </Link>
          </div>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 10 }}>
          {['apple', 'costco', 'mcdonalds', 'hermes', 'tsmc', 'nvidia', 'byd', 'tencent', 'nintendo', 'ikea'].map(
            (qid) => {
              const qc = getCompanyById(qid);
              if (!qc) return null;
              return (
                <button
                  key={qid}
                  type="button"
                  className={`chip ${company.id === qid ? 'active' : ''}`}
                  onClick={() => handleSelect(qid)}
                >
                  {qc.nameZh}
                </button>
              );
            }
          )}
        </div>
      </div>

      <div className="card" style={{ marginBottom: 16 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 10, marginBottom: 14 }}>
          <div>
            <div style={{ fontSize: 19, fontWeight: 800, color: 'var(--navy-900)' }}>
              {company.nameZh} · {company.businessModel.archetype}
            </div>
            <div style={{ fontSize: 13.5, color: 'var(--ink-secondary)', marginTop: 3 }}>
              {company.businessModel.summary}
            </div>
          </div>
          <span className="badge badge-blue mono">{company.ticker}</span>
        </div>

        <div className="bmc-grid">
          <div className="bmc-block bmc-kp">
            <div className="bmc-block-title">
              <span>1. 关键伙伴 (KP)</span>
            </div>
            <p>{company.businessModel.canvas.keyPartners}</p>
          </div>
          <div className="bmc-block bmc-ka">
            <div className="bmc-block-title">
              <span>2. 关键业务 (KA)</span>
            </div>
            <p>{company.businessModel.canvas.keyActivities}</p>
          </div>
          <div className="bmc-block bmc-kr">
            <div className="bmc-block-title">
              <span>3. 核心资源 (KR)</span>
            </div>
            <p>{company.businessModel.canvas.keyResources}</p>
          </div>
          <div className="bmc-block bmc-vp" style={{ background: 'var(--blue-50)', borderColor: '#93C5FD' }}>
            <div className="bmc-block-title">
              <span>4. 核心价值主张 (VP)</span>
            </div>
            <p>{company.businessModel.canvas.valueProposition}</p>
          </div>
          <div className="bmc-block bmc-cr">
            <div className="bmc-block-title">
              <span>5. 客户关系 (CR)</span>
            </div>
            <p>{company.businessModel.canvas.customerRelationships}</p>
          </div>
          <div className="bmc-block bmc-ch">
            <div className="bmc-block-title">
              <span>6. 渠道通路 (CH)</span>
            </div>
            <p>{company.businessModel.canvas.channels}</p>
          </div>
          <div className="bmc-block bmc-cs">
            <div className="bmc-block-title">
              <span>7. 客户细分 (CS)</span>
            </div>
            <p>{company.businessModel.canvas.customerSegments}</p>
          </div>
          <div className="bmc-block bmc-cf" style={{ background: '#FFFBEB', borderColor: '#FDE68A' }}>
            <div className="bmc-block-title" style={{ color: '#B45309' }}>
              <span>8. 成本结构 (C$)</span>
            </div>
            <p>{company.businessModel.canvas.costFocus}</p>
          </div>
          <div className="bmc-block bmc-rs" style={{ background: '#ECFDF5', borderColor: '#A7F3D0' }}>
            <div className="bmc-block-title" style={{ color: '#047857' }}>
              <span>9. 收入来源 (R$)</span>
            </div>
            <p>{company.businessModel.canvas.revenueMechanics}</p>
          </div>
        </div>
      </div>

      <div className="callout">
        <strong>新手读图秘诀：</strong>看商业模式画布分左右两半——<strong>右半边（VP → 渠道/关系 → 客群 → 收入）</strong>看公司怎么创造价值并把钱收回来；<strong>左半边（关键资源/业务/伙伴 → 成本）</strong>看为了交付这些价值要付出什么代价。只有右边赚的钱显著大于左边烧的钱、且能持续复利，才是一门好生意。
      </div>
    </div>
  );
};
