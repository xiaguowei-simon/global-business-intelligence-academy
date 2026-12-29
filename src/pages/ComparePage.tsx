import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { GitCompare, Plus, Sparkles, X } from 'lucide-react';
import { ALL_COMPANIES, getCompanyById } from '../data/companies';
import { SECTOR_MAP } from '../data/sectors';
import { CompanyDossier } from '../types/domain';
import { WorkspaceStore } from '../store/useWorkspaceStore';

interface ComparePageProps {
  store: WorkspaceStore;
}

const PRESET_BATTLES = [
  { label: '智能手机生态：苹果 vs 三星 vs 小米 vs 华为', ids: ['apple', 'samsung', 'xiaomi', 'huawei'] },
  { label: '百年饮料：可口可乐 vs 百事', ids: ['coca-cola', 'pepsico'] },
  { label: '奢侈品三强：LVMH vs 爱马仕 vs 开云', ids: ['lvmh', 'hermes', 'kering'] },
  { label: '汽车变局：丰田 vs 特斯拉 vs 比亚迪 vs 大众', ids: ['toyota', 'tesla', 'byd', 'volkswagen'] },
  { label: '芯片与AI链：英伟达 vs 台积电 vs ASML vs AMD', ids: ['nvidia', 'tsmc', 'asml', 'amd'] },
  { label: '中国互联网：腾讯 vs 阿里 vs 字节跳动 vs 拼多多', ids: ['tencent', 'alibaba', 'bytedance', 'pinduoduo'] },
  { label: '零售现金流：Costco vs 沃尔玛 vs 亚马逊 vs 宜家', ids: ['costco', 'walmart', 'amazon', 'ikea'] },
  { label: '娱乐与游戏：任天堂 vs 索尼 vs 迪士尼 vs Netflix', ids: ['nintendo', 'sony', 'disney', 'netflix'] },
];

export const ComparePage: React.FC<ComparePageProps> = ({ store }) => {
  const [pickerId, setPickerId] = useState('');

  const selectedCompanies = store.state.compareCompanyIds
    .map((id) => getCompanyById(id))
    .filter((c): c is CompanyDossier => Boolean(c));

  const handleAdd = () => {
    if (!pickerId) return;
    if (!store.state.compareCompanyIds.includes(pickerId)) {
      store.toggleCompareCompany(pickerId);
    }
    setPickerId('');
  };

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">企业横向对比矩阵</h1>
        <p className="page-subtitle">
          同时选择 2–4 家全球企业，并排拆解它们的商业模式、盈利口径、成本结构、护城河与产业链定位。
        </p>
      </div>

      {/* Classic Preset Battles */}
      <div className="card card-tight" style={{ marginBottom: 14 }}>
        <div style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--navy-900)', marginBottom: 8, display: 'flex', alignItems: 'center', gap: 6 }}>
          <Sparkles size={14} color="#1D4ED8" /> 经典商业对决一键加载
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7 }}>
          {PRESET_BATTLES.map((preset) => (
            <button
              key={preset.label}
              type="button"
              className="chip"
              onClick={() => store.setCompareCompanies(preset.ids)}
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      {/* Selector Bar */}
      <div className="card card-tight" style={{ marginBottom: 16 }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center', marginBottom: 10 }}>
          {selectedCompanies.map((c) => (
            <span key={c.id} className="badge badge-navy" style={{ padding: '5px 10px', fontSize: 12.5 }}>
              {c.nameZh} ({c.ticker})
              <button
                type="button"
                onClick={() => store.toggleCompareCompany(c.id)}
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: '#93C5FD',
                  cursor: 'pointer',
                  padding: 0,
                  marginLeft: 6,
                  display: 'inline-flex',
                }}
                aria-label={`移除 ${c.nameZh}`}
              >
                <X size={13} />
              </button>
            </span>
          ))}
        </div>

        <div style={{ display: 'flex', gap: 8, maxWidth: 480 }}>
          <select
            className="select"
            value={pickerId}
            onChange={(e) => setPickerId(e.target.value)}
            aria-label="选择要加入对比的企业"
          >
            <option value="">添加企业到对比栏（最多 4 家）...</option>
            {ALL_COMPANIES.filter((c) => !store.state.compareCompanyIds.includes(c.id)).map((c) => (
              <option key={c.id} value={c.id}>
                {c.nameZh} ({c.nameEn}) - {SECTOR_MAP[c.sector].nameZh}
              </option>
            ))}
          </select>
          <button type="button" className="btn btn-primary" onClick={handleAdd} disabled={!pickerId}>
            <Plus size={15} /> 加入
          </button>
        </div>
      </div>

      {selectedCompanies.length === 0 ? (
        <div className="empty-state">
          <GitCompare size={28} style={{ opacity: 0.5, marginBottom: 8 }} />
          <div>当前对比栏为空，点击上方经典对决组合或从下拉菜单挑选 2–4 家企业开始对比。</div>
        </div>
      ) : (
        <div className="table-wrap">
          <table className="terminal-table">
            <thead>
              <tr>
                <th style={{ width: 150 }}>对比维度</th>
                {selectedCompanies.map((c) => (
                  <th key={c.id} style={{ minWidth: 210 }}>
                    <Link to={`/company/${c.id}`} style={{ color: 'var(--blue-700)', fontSize: 14 }}>
                      {c.nameZh}
                    </Link>
                    <div style={{ fontWeight: 500, fontSize: 11.5, color: 'var(--ink-muted)', textTransform: 'none' }}>
                      {c.nameEn} · {c.ticker}
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <strong>一句话定位</strong>
                </td>
                {selectedCompanies.map((c) => (
                  <td key={c.id}>{c.basicInfo.oneLiner}</td>
                ))}
              </tr>
              <tr>
                <td>
                  <strong>所属行业与总部</strong>
                </td>
                {selectedCompanies.map((c) => (
                  <td key={c.id}>
                    <span className="badge badge-blue">{SECTOR_MAP[c.sector].nameZh}</span>
                    <div style={{ fontSize: 12.5, color: 'var(--ink-muted)', marginTop: 4 }}>
                      {c.headquarters} · Est. {c.foundedYear}
                    </div>
                  </td>
                ))}
              </tr>
              <tr>
                <td>
                  <strong>商业模式原型</strong>
                </td>
                {selectedCompanies.map((c) => (
                  <td key={c.id}>
                    <strong>{c.businessModel.archetype}</strong>
                    <div style={{ fontSize: 12.5, color: 'var(--ink-secondary)', marginTop: 4 }}>
                      {c.businessModel.summary}
                    </div>
                  </td>
                ))}
              </tr>
              <tr>
                <td>
                  <strong>核心护城河</strong>
                </td>
                {selectedCompanies.map((c) => (
                  <td key={c.id}>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4, marginBottom: 6 }}>
                      {c.competitiveAdvantages.moats.map((m) => (
                        <span key={m} className="badge badge-navy" style={{ fontSize: 11 }}>
                          {m}
                        </span>
                      ))}
                    </div>
                    <div style={{ fontSize: 12.5, color: 'var(--ink-secondary)' }}>
                      {c.competitiveAdvantages.deepDive}
                    </div>
                  </td>
                ))}
              </tr>
              <tr>
                <td>
                  <strong>盈利与毛利特征</strong>
                </td>
                {selectedCompanies.map((c) => (
                  <td key={c.id}>{c.basicInfo.grossMarginProfile}</td>
                ))}
              </tr>
              <tr>
                <td>
                  <strong>核心收入来源与口径</strong>
                </td>
                {selectedCompanies.map((c) => (
                  <td key={c.id}>
                    <div style={{ marginBottom: 5 }}>{c.revenueStreams.segments.join(' / ')}</div>
                    <div style={{ fontSize: 12, color: 'var(--ink-muted)' }}>
                      {c.revenueStreams.reportedRevenueNote}
                    </div>
                  </td>
                ))}
              </tr>
              <tr>
                <td>
                  <strong>主要成本驱动</strong>
                </td>
                {selectedCompanies.map((c) => (
                  <td key={c.id}>
                    <div style={{ marginBottom: 4, fontWeight: 600 }}>
                      {c.costStructure.majorDrivers.join(' · ')}
                    </div>
                    <div style={{ fontSize: 12.5, color: 'var(--ink-secondary)' }}>
                      {c.costStructure.marginCharacteristics}
                    </div>
                  </td>
                ))}
              </tr>
              <tr>
                <td>
                  <strong>品牌与价格带</strong>
                </td>
                {selectedCompanies.map((c) => (
                  <td key={c.id}>
                    <div>
                      <strong>{c.brandPositioning.priceTier}</strong>
                    </div>
                    <div style={{ fontSize: 12.5, color: 'var(--ink-secondary)', marginTop: 3 }}>
                      {c.brandPositioning.mentalPosition}
                    </div>
                  </td>
                ))}
              </tr>
              <tr>
                <td>
                  <strong>产业链卡位与议价</strong>
                </td>
                {selectedCompanies.map((c) => (
                  <td key={c.id}>
                    <div style={{ marginBottom: 4 }}>{c.valueChain.ownPosition}</div>
                    <div style={{ fontSize: 12, color: 'var(--blue-700)' }}>
                      {c.valueChain.bargainingPower}
                    </div>
                  </td>
                ))}
              </tr>
              <tr>
                <td>
                  <strong>代表性失误警示</strong>
                </td>
                {selectedCompanies.map((c) => (
                  <td key={c.id}>
                    <strong style={{ color: 'var(--rose-700)' }}>{c.failureCase.title}</strong>
                    <div style={{ fontSize: 12.5, color: 'var(--ink-secondary)', marginTop: 3 }}>
                      {c.failureCase.takeaway}
                    </div>
                  </td>
                ))}
              </tr>
              <tr>
                <td>
                  <strong>披露口径与年份</strong>
                </td>
                {selectedCompanies.map((c) => (
                  <td key={c.id} style={{ fontSize: 12, color: 'var(--ink-muted)' }}>
                    {c.sources.dataYear}
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
