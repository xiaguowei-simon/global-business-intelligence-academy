import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Network } from 'lucide-react';
import { VALUE_CHAINS } from '../data/valueChains';
import { getCompanyById } from '../data/companies';
import { ValueChainNode } from '../types/domain';

const STAGES: ValueChainNode['stage'][] = [
  '上游要素与核心器件',
  '中游制造、整合与平台',
  '下游渠道、终端与消费者',
];

export const ValueChainsPage: React.FC = () => {
  const [activeId, setActiveId] = useState(VALUE_CHAINS[0].id);
  const chain = VALUE_CHAINS.find((v) => v.id === activeId) || VALUE_CHAINS[0];

  const powerBadgeClass = (power: ValueChainNode['bargainingPower']) => {
    if (power === '极强') return 'badge-navy';
    if (power === '较强') return 'badge-blue';
    if (power === '中等') return 'badge-amber';
    return 'badge-rose';
  };

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">全球核心产业链关系图谱 ({VALUE_CHAINS.length})</h1>
        <p className="page-subtitle">
          从上游核心器件到下游终端消费者，一图看懂整条产业链的议价结构、毛利池分布与链主企业。
        </p>
      </div>

      <div className="filter-bar">
        {VALUE_CHAINS.map((v) => (
          <button
            key={v.id}
            type="button"
            className={`chip ${v.id === chain.id ? 'active' : ''}`}
            onClick={() => setActiveId(v.id)}
          >
            {v.title}
          </button>
        ))}
      </div>

      <div className="card" style={{ marginBottom: 16 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
          <Network size={20} color="#1D4ED8" />
          <h2 style={{ margin: 0, fontSize: 19, color: 'var(--navy-900)' }}>{chain.title}</h2>
        </div>
        <p style={{ margin: '0 0 12px', color: 'var(--ink-secondary)', fontSize: 14 }}>
          {chain.industryOverview}
        </p>
        <div className="callout">
          <strong>利润池分布洞察：</strong>
          {chain.profitPoolInsight}
        </div>
      </div>

      {/* Three-Stage Value Chain Interactive Columns */}
      <div className="chain-columns">
        {STAGES.map((stage, stageIndex) => {
          const nodes = chain.nodes.filter((n) => n.stage === stage);
          return (
            <div key={stage} className="chain-stage">
              <div className="chain-stage-title" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span>
                  {stageIndex + 1}. {stage}
                </span>
                {stageIndex < 2 && <ArrowRight size={15} color="#2563EB" />}
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {nodes.map((node) => (
                  <div key={node.id} className="card card-tight" style={{ background: '#FFFFFF' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 6, marginBottom: 6 }}>
                      <strong style={{ fontSize: 14.5, color: 'var(--navy-900)' }}>{node.title}</strong>
                      <span className={`badge ${powerBadgeClass(node.bargainingPower)}`} style={{ flexShrink: 0 }}>
                        议价力：{node.bargainingPower}
                      </span>
                    </div>
                    <div style={{ fontSize: 12, color: 'var(--blue-700)', fontWeight: 600, marginBottom: 6 }}>
                      利润轮廓：{node.marginProfile}
                    </div>
                    <p style={{ margin: '0 0 8px', fontSize: 13, color: 'var(--ink-secondary)' }}>
                      {node.description}
                    </p>
                    <div
                      style={{
                        fontSize: 12,
                        background: 'var(--surface-subtle)',
                        padding: '7px 9px',
                        borderRadius: 7,
                        color: 'var(--ink-secondary)',
                        marginBottom: 10,
                      }}
                    >
                      <strong>护城河机制：</strong>
                      {node.keyMechanism}
                    </div>

                    <div style={{ fontSize: 11.5, fontWeight: 700, color: 'var(--ink-muted)', marginBottom: 5 }}>
                      代表企业档案
                    </div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
                      {node.companyIds.map((cid) => {
                        const c = getCompanyById(cid);
                        if (!c) return null;
                        return (
                          <Link
                            key={cid}
                            to={`/company/${cid}`}
                            className="badge badge-blue"
                            style={{ padding: '4px 8px' }}
                          >
                            {c.nameZh}
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      <div style={{ marginTop: 14, fontSize: 12.5, color: 'var(--ink-muted)' }}>
        参考来源：{chain.sources.join(' · ')} ·{' '}
        <Link to="/courses?id=supply-chain" style={{ color: 'var(--blue-700)', fontWeight: 600 }}>
          延伸学习《供应链与产业链议价》课程 →
        </Link>
      </div>
    </div>
  );
};
