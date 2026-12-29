import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  BookOpen,
  Bookmark,
  CheckCircle2,
  GitCompare,
  ListPlus,
  PenLine,
  ShieldAlert,
  TrendingUp,
} from 'lucide-react';
import { getCompanyById } from '../data/companies';
import { SECTOR_MAP } from '../data/sectors';
import { COURSE_MAP } from '../data/courses';
import { WorkspaceStore } from '../store/useWorkspaceStore';

interface CompanyDetailPageProps {
  store: WorkspaceStore;
}

const SECTION_ANCHORS = [
  { id: 'sec-1', label: '1. 基本信息' },
  { id: 'sec-2', label: '2. 创始人' },
  { id: 'sec-3', label: '3. 发展历史' },
  { id: 'sec-4', label: '4. 战略转折' },
  { id: 'sec-5', label: '5. 核心产品' },
  { id: 'sec-6', label: '6. 商业模式' },
  { id: 'sec-7', label: '7. 收入来源' },
  { id: 'sec-8', label: '8. 成本结构' },
  { id: 'sec-9', label: '9. 品牌定位' },
  { id: 'sec-10', label: '10. 营销策略' },
  { id: 'sec-11', label: '11. 竞争优势' },
  { id: 'sec-12', label: '12. 竞争对手' },
  { id: 'sec-13', label: '13. 产业链' },
  { id: 'sec-14', label: '14. 成功案例' },
  { id: 'sec-15', label: '15. 失败案例' },
  { id: 'sec-16', label: '16. 商业经验' },
  { id: 'sec-17', label: '17. 来源口径' },
];

export const CompanyDetailPage: React.FC<CompanyDetailPageProps> = ({ store }) => {
  const { id } = useParams<{ id: string }>();
  const company = id ? getCompanyById(id) : undefined;

  const [noteOpen, setNoteOpen] = useState(false);
  const [noteTitle, setNoteTitle] = useState('');
  const [noteContent, setNoteContent] = useState('');
  const [selectedListId, setSelectedListId] = useState(store.state.researchLists[0]?.id || '');
  const [listFeedback, setListFeedback] = useState('');

  if (!company) {
    return (
      <div className="empty-state">
        <h2>未找到该企业档案</h2>
        <p>该企业标识不存在或链接有误。</p>
        <Link to="/companies" className="btn btn-primary">
          返回企业数据库
        </Link>
      </div>
    );
  }

  const isStarred = store.state.bookmarkedCompanyIds.includes(company.id);
  const inCompare = store.state.compareCompanyIds.includes(company.id);
  const companyNotes = store.state.notes.filter((n) => n.companyId === company.id);

  const scrollToSection = (secId: string) => {
    const el = document.getElementById(secId);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSaveNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteContent.trim()) return;
    store.addNote({
      title: noteTitle.trim() || `${company.nameZh} 研究笔记`,
      content: noteContent,
      companyId: company.id,
      companyName: company.nameZh,
      tags: [SECTOR_MAP[company.sector].nameZh, ...company.competitiveAdvantages.moats.slice(0, 2)],
    });
    setNoteTitle('');
    setNoteContent('');
    setNoteOpen(false);
  };

  const handleAddToList = () => {
    if (!selectedListId) return;
    store.addCompanyToList(selectedListId, company.id);
    setListFeedback('已加入清单');
    setTimeout(() => setListFeedback(''), 2000);
  };

  return (
    <div>
      <div style={{ marginBottom: 12 }}>
        <Link to="/companies" className="btn btn-ghost btn-sm" style={{ paddingLeft: 4 }}>
          <ArrowLeft size={15} /> 返回企业数据库
        </Link>
      </div>

      {/* Top Dossier Header */}
      <section className="terminal-hero" style={{ marginBottom: 14 }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 10 }}>
          <span className="badge" style={{ background: 'rgba(255,255,255,0.16)', color: '#fff', borderColor: 'rgba(255,255,255,0.28)' }}>
            {SECTOR_MAP[company.sector].nameZh}
          </span>
          <span className="badge mono" style={{ background: 'rgba(56,189,248,0.2)', color: '#E0F2FE', borderColor: 'rgba(56,189,248,0.4)' }}>
            {company.ticker}
          </span>
          <span className="badge" style={{ background: 'rgba(255,255,255,0.12)', color: '#DBEAFE', borderColor: 'transparent' }}>
            创立于 {company.foundedYear} · {company.headquarters}
          </span>
        </div>

        <h1 style={{ marginBottom: 6 }}>
          {company.nameZh} <span style={{ fontWeight: 500, opacity: 0.85, fontSize: '0.78em' }}>{company.nameEn}</span>
        </h1>
        <p style={{ marginBottom: 16 }}>{company.basicInfo.oneLiner}</p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
          <button
            type="button"
            className="btn btn-sm"
            style={{
              background: isStarred ? '#38BDF8' : 'rgba(255,255,255,0.15)',
              color: isStarred ? '#0B1F3A' : '#FFFFFF',
              borderColor: 'rgba(255,255,255,0.25)',
            }}
            onClick={() => store.toggleCompanyBookmark(company.id)}
          >
            <Bookmark size={14} fill={isStarred ? 'currentColor' : 'none'} />
            {isStarred ? '已收藏' : '收藏档案'}
          </button>

          <button
            type="button"
            className="btn btn-sm"
            style={{
              background: inCompare ? '#FFFFFF' : 'rgba(255,255,255,0.15)',
              color: inCompare ? '#0B1F3A' : '#FFFFFF',
              borderColor: 'rgba(255,255,255,0.25)',
            }}
            onClick={() => store.toggleCompareCompany(company.id)}
          >
            <GitCompare size={14} />
            {inCompare ? '已在对比栏' : '加入横向对比'}
          </button>

          <button
            type="button"
            className="btn btn-sm"
            style={{ background: 'rgba(255,255,255,0.15)', color: '#FFFFFF', borderColor: 'rgba(255,255,255,0.25)' }}
            onClick={() => setNoteOpen((v) => !v)}
          >
            <PenLine size={14} />
            记研究笔记 ({companyNotes.length})
          </button>

          <Link
            to={`/canvas?company=${company.id}`}
            className="btn btn-sm"
            style={{ background: 'rgba(255,255,255,0.15)', color: '#FFFFFF', borderColor: 'rgba(255,255,255,0.25)' }}
          >
            查看独立画布
          </Link>

          {store.state.researchLists.length > 0 && (
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, marginLeft: 'auto' }}>
              <select
                value={selectedListId}
                onChange={(e) => setSelectedListId(e.target.value)}
                style={{
                  height: 31,
                  borderRadius: 7,
                  border: '1px solid rgba(255,255,255,0.3)',
                  background: 'rgba(11,31,58,0.75)',
                  color: '#fff',
                  fontSize: 12.5,
                  padding: '0 8px',
                }}
              >
                {store.state.researchLists.map((l) => (
                  <option key={l.id} value={l.id}>
                    {l.name}
                  </option>
                ))}
              </select>
              <button
                type="button"
                className="btn btn-sm"
                style={{ background: '#2563EB', color: '#fff' }}
                onClick={handleAddToList}
              >
                <ListPlus size={14} />
                {listFeedback || '加入清单'}
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Inline Quick Note Drawer */}
      {noteOpen && (
        <form onSubmit={handleSaveNote} className="card" style={{ marginBottom: 14, borderColor: 'var(--blue-500)' }}>
          <h3 style={{ margin: '0 0 10px', fontSize: 15, color: 'var(--navy-900)' }}>
            为 {company.nameZh} 添加本地研究笔记
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <input
              className="input"
              value={noteTitle}
              onChange={(e) => setNoteTitle(e.target.value)}
              placeholder={`例如：${company.nameZh} 的护城河核心观察`}
            />
            <textarea
              className="textarea"
              rows={3}
              value={noteContent}
              onChange={(e) => setNoteContent(e.target.value)}
              placeholder="写下你对这家公司商业模式、财务特征或竞争格局的思考..."
              required
            />
            <div style={{ display: 'flex', gap: 8 }}>
              <button type="submit" className="btn btn-primary btn-sm">
                保存到本地研究台
              </button>
              <button type="button" className="btn btn-secondary btn-sm" onClick={() => setNoteOpen(false)}>
                取消
              </button>
            </div>
          </div>
        </form>
      )}

      {/* 17-Section Quick Anchor Pills */}
      <div className="dossier-anchor-bar" aria-label="17项档案快速跳转">
        {SECTION_ANCHORS.map((sec) => (
          <button
            key={sec.id}
            type="button"
            className="chip"
            style={{ flexShrink: 0, fontSize: 12 }}
            onClick={() => scrollToSection(sec.id)}
          >
            {sec.label}
          </button>
        ))}
      </div>

      {/* 1. 企业基本信息 */}
      <section id="sec-1" className="dossier-section">
        <div className="dossier-section-header">
          <span className="dossier-num">01</span>
          <h3>企业基本信息</h3>
        </div>
        <div className="grid-2" style={{ gap: 12 }}>
          <div className="bmc-block">
            <div className="bmc-block-title">规模与市场坐标</div>
            <p>{company.basicInfo.scaleReference}</p>
          </div>
          <div className="bmc-block">
            <div className="bmc-block-title">盈利与毛利轮廓</div>
            <p>{company.basicInfo.grossMarginProfile}</p>
          </div>
        </div>
        <div className="callout" style={{ marginTop: 12 }}>
          <strong>财务披露口径说明：</strong>
          {company.basicInfo.fiscalDisclosureNote}
        </div>
      </section>

      {/* 2. 创始人及创立背景 */}
      <section id="sec-2" className="dossier-section">
        <div className="dossier-section-header">
          <span className="dossier-num">02</span>
          <h3>创始人及创立背景</h3>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 10 }}>
          {company.founders.names.map((name) => (
            <span key={name} className="badge badge-blue">
              创始人：{name}
            </span>
          ))}
          <span className="badge">总部：{company.headquarters}</span>
          <span className="badge mono">创立年份：{company.foundedYear}</span>
        </div>
        <p style={{ margin: 0, color: 'var(--ink-secondary)' }}>{company.founders.originStory}</p>
      </section>

      {/* 3. 发展历史 */}
      <section id="sec-3" className="dossier-section">
        <div className="dossier-section-header">
          <span className="dossier-num">03</span>
          <h3>发展历史（企业时间轴）</h3>
        </div>
        <div className="timeline-list">
          {company.history.map((m, idx) => (
            <div key={`${m.year}-${idx}`} className="timeline-item">
              <span className="timeline-dot" />
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, flexWrap: 'wrap' }}>
                <span className="badge badge-navy mono">{m.year}</span>
                <strong style={{ color: 'var(--navy-900)' }}>{m.event}</strong>
              </div>
              <p style={{ margin: '4px 0 0', fontSize: 13.5, color: 'var(--ink-secondary)' }}>
                {m.significance}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 4. 关键战略转折 */}
      <section id="sec-4" className="dossier-section">
        <div className="dossier-section-header">
          <span className="dossier-num">04</span>
          <h3>关键战略转折</h3>
        </div>
        <div className="grid-2">
          {company.strategicPivots.map((pivot, idx) => (
            <div key={idx} className="bmc-block">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                <strong style={{ fontSize: 14.5, color: 'var(--navy-900)' }}>{pivot.title}</strong>
                <span className="badge badge-blue mono">{pivot.period}</span>
              </div>
              <p style={{ marginBottom: 6 }}>
                <strong>当时困境：</strong>
                {pivot.dilemma}
              </p>
              <p style={{ marginBottom: 6 }}>
                <strong>关键决策：</strong>
                {pivot.decision}
              </p>
              <p style={{ color: 'var(--emerald-700)' }}>
                <strong>战略结果：</strong>
                {pivot.outcome}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 5. 核心产品与业务 */}
      <section id="sec-5" className="dossier-section">
        <div className="dossier-section-header">
          <span className="dossier-num">05</span>
          <h3>核心产品与业务矩阵</h3>
        </div>
        <div className="grid-3">
          {company.coreProducts.map((prod) => (
            <div key={prod.name} className="bmc-block">
              <div className="bmc-block-title">
                <span>{prod.name}</span>
                <span className="badge" style={{ fontSize: 10.5 }}>
                  {prod.role}
                </span>
              </div>
              <p>{prod.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 6. 商业模式 & 9格画布 */}
      <section id="sec-6" className="dossier-section">
        <div className="dossier-section-header">
          <span className="dossier-num">06</span>
          <h3>商业模式与 9 格画布</h3>
          <span className="badge badge-blue" style={{ marginLeft: 'auto' }}>
            {company.businessModel.archetype}
          </span>
        </div>
        <p style={{ margin: '0 0 14px', color: 'var(--ink-secondary)' }}>{company.businessModel.summary}</p>
        <div className="bmc-grid">
          <div className="bmc-block bmc-kp">
            <div className="bmc-block-title">关键伙伴 KP</div>
            <p>{company.businessModel.canvas.keyPartners}</p>
          </div>
          <div className="bmc-block bmc-ka">
            <div className="bmc-block-title">关键业务 KA</div>
            <p>{company.businessModel.canvas.keyActivities}</p>
          </div>
          <div className="bmc-block bmc-kr">
            <div className="bmc-block-title">核心资源 KR</div>
            <p>{company.businessModel.canvas.keyResources}</p>
          </div>
          <div className="bmc-block bmc-vp" style={{ background: 'var(--blue-50)', borderColor: 'var(--blue-100)' }}>
            <div className="bmc-block-title">价值主张 VP</div>
            <p>{company.businessModel.canvas.valueProposition}</p>
          </div>
          <div className="bmc-block bmc-cr">
            <div className="bmc-block-title">客户关系 CR</div>
            <p>{company.businessModel.canvas.customerRelationships}</p>
          </div>
          <div className="bmc-block bmc-ch">
            <div className="bmc-block-title">触达渠道 CH</div>
            <p>{company.businessModel.canvas.channels}</p>
          </div>
          <div className="bmc-block bmc-cs">
            <div className="bmc-block-title">目标客群 CS</div>
            <p>{company.businessModel.canvas.customerSegments}</p>
          </div>
          <div className="bmc-block bmc-cf">
            <div className="bmc-block-title">成本结构焦点 C$</div>
            <p>{company.businessModel.canvas.costFocus}</p>
          </div>
          <div className="bmc-block bmc-rs">
            <div className="bmc-block-title">收入变现机制 R$</div>
            <p>{company.businessModel.canvas.revenueMechanics}</p>
          </div>
        </div>
      </section>

      {/* 7. 收入来源 & 8. 成本结构 */}
      <div className="grid-2">
        <section id="sec-7" className="dossier-section">
          <div className="dossier-section-header">
            <span className="dossier-num">07</span>
            <h3>收入来源</h3>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 10 }}>
            {company.revenueStreams.segments.map((seg) => (
              <span key={seg} className="badge badge-blue">
                {seg}
              </span>
            ))}
          </div>
          <p style={{ margin: '0 0 10px', fontSize: 14, color: 'var(--ink-secondary)' }}>
            {company.revenueStreams.monetizationLogic}
          </p>
          <div className="callout" style={{ fontSize: 12.5 }}>
            <strong>公开营收口径：</strong>
            {company.revenueStreams.reportedRevenueNote}
          </div>
        </section>

        <section id="sec-8" className="dossier-section">
          <div className="dossier-section-header">
            <span className="dossier-num">08</span>
            <h3>成本结构</h3>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 10 }}>
            {company.costStructure.majorDrivers.map((d) => (
              <span key={d} className="badge">
                {d}
              </span>
            ))}
          </div>
          <p style={{ margin: 0, fontSize: 14, color: 'var(--ink-secondary)' }}>
            {company.costStructure.marginCharacteristics}
          </p>
          <div style={{ marginTop: 12 }}>
            <Link to="/courses?id=gross-margin" className="btn btn-soft btn-sm">
              <BookOpen size={13} /> 关联课程：毛利率与成本拆解
            </Link>
          </div>
        </section>
      </div>

      {/* 9. 品牌定位 & 10. 营销策略 */}
      <div className="grid-2">
        <section id="sec-9" className="dossier-section">
          <div className="dossier-section-header">
            <span className="dossier-num">09</span>
            <h3>品牌定位</h3>
          </div>
          <p style={{ margin: '0 0 8px', fontSize: 14 }}>
            <strong>目标人群：</strong>
            {company.brandPositioning.targetAudience}
          </p>
          <p style={{ margin: '0 0 8px', fontSize: 14 }}>
            <strong>价格带定位：</strong>
            {company.brandPositioning.priceTier}
          </p>
          <p style={{ margin: 0, fontSize: 14, color: 'var(--ink-secondary)' }}>
            <strong>心智占位：</strong>
            {company.brandPositioning.mentalPosition}
          </p>
        </section>

        <section id="sec-10" className="dossier-section">
          <div className="dossier-section-header">
            <span className="dossier-num">10</span>
            <h3>营销策略</h3>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 8 }}>
            {company.marketingStrategy.acquisitionChannels.map((ch) => (
              <span key={ch} className="badge badge-blue">
                {ch}
              </span>
            ))}
          </div>
          <p style={{ margin: '0 0 8px', fontSize: 14 }}>
            <strong>核心打法：</strong>
            {company.marketingStrategy.signaturePlaybook}
          </p>
          <p style={{ margin: 0, fontSize: 14, color: 'var(--ink-secondary)' }}>
            <strong>留存与复购机制：</strong>
            {company.marketingStrategy.retentionMechanism}
          </p>
        </section>
      </div>

      {/* 11. 核心竞争优势 & 12. 主要竞争对手 */}
      <section id="sec-11" className="dossier-section">
        <div className="dossier-section-header">
          <span className="dossier-num">11</span>
          <h3>核心竞争优势（商业护城河）</h3>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 10 }}>
          {company.competitiveAdvantages.moats.map((m) => (
            <span key={m} className="badge badge-navy">
              {m}
            </span>
          ))}
        </div>
        <p style={{ margin: 0, color: 'var(--ink-secondary)' }}>{company.competitiveAdvantages.deepDive}</p>
      </section>

      <section id="sec-12" className="dossier-section">
        <div className="dossier-section-header">
          <span className="dossier-num">12</span>
          <h3>主要竞争对手</h3>
        </div>
        <div className="grid-3">
          {company.competitors.map((comp) => {
            const linked = comp.companyId ? getCompanyById(comp.companyId) : undefined;
            return (
              <div key={comp.name} className="bmc-block">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                  <strong style={{ color: 'var(--navy-900)' }}>{comp.name}</strong>
                  {linked && (
                    <Link to={`/company/${linked.id}`} className="badge badge-blue">
                      查看档案
                    </Link>
                  )}
                </div>
                <p style={{ marginBottom: linked ? 8 : 0 }}>{comp.battleground}</p>
                {linked && (
                  <Link
                    to="/compare"
                    onClick={() => store.setCompareCompanies([company.id, linked.id])}
                    className="btn btn-soft btn-sm"
                  >
                    <GitCompare size={12} /> 立即与 {company.nameZh} 对比
                  </Link>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* 13. 产业链位置 */}
      <section id="sec-13" className="dossier-section">
        <div className="dossier-section-header">
          <span className="dossier-num">13</span>
          <h3>产业链位置与议价权</h3>
          <Link to="/chains" className="btn btn-soft btn-sm" style={{ marginLeft: 'auto' }}>
            查看行业全链图谱
          </Link>
        </div>
        <div className="grid-3" style={{ marginBottom: 10 }}>
          <div className="bmc-block">
            <div className="bmc-block-title">上游要素 / 供应商</div>
            <p>{company.valueChain.upstream}</p>
          </div>
          <div className="bmc-block" style={{ background: 'var(--blue-50)', borderColor: 'var(--blue-100)' }}>
            <div className="bmc-block-title">自身核心卡位</div>
            <p>{company.valueChain.ownPosition}</p>
          </div>
          <div className="bmc-block">
            <div className="bmc-block-title">下游渠道 / 客户</div>
            <p>{company.valueChain.downstream}</p>
          </div>
        </div>
        <div className="callout">
          <strong>产业链议价能力评估：</strong>
          {company.valueChain.bargainingPower}
        </div>
      </section>

      {/* 14. 成功案例 & 15. 失败案例 */}
      <div className="grid-2">
        <section id="sec-14" className="dossier-section" style={{ borderTop: '3px solid var(--emerald-700)' }}>
          <div className="dossier-section-header">
            <span className="dossier-num" style={{ background: 'var(--emerald-700)' }}>
              14
            </span>
            <h3>经典成功案例</h3>
            <TrendingUp size={16} color="#047857" style={{ marginLeft: 'auto' }} />
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
            <strong style={{ fontSize: 15, color: 'var(--navy-900)' }}>{company.successCase.title}</strong>
            <span className="badge badge-green mono">{company.successCase.period}</span>
          </div>
          <p style={{ margin: '0 0 10px', fontSize: 14, color: 'var(--ink-secondary)' }}>
            {company.successCase.summary}
          </p>
          <div style={{ fontSize: 13, color: 'var(--emerald-700)', fontWeight: 600 }}>
            底层逻辑：{company.successCase.takeaway}
          </div>
        </section>

        <section id="sec-15" className="dossier-section" style={{ borderTop: '3px solid var(--rose-700)' }}>
          <div className="dossier-section-header">
            <span className="dossier-num" style={{ background: 'var(--rose-700)' }}>
              15
            </span>
            <h3>真实失败 / 失误案例</h3>
            <ShieldAlert size={16} color="#BE123C" style={{ marginLeft: 'auto' }} />
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
            <strong style={{ fontSize: 15, color: 'var(--navy-900)' }}>{company.failureCase.title}</strong>
            <span className="badge badge-rose mono">{company.failureCase.period}</span>
          </div>
          <p style={{ margin: '0 0 10px', fontSize: 14, color: 'var(--ink-secondary)' }}>
            {company.failureCase.summary}
          </p>
          <div style={{ fontSize: 13, color: 'var(--rose-700)', fontWeight: 600 }}>
            商业教训：{company.failureCase.takeaway}
          </div>
        </section>
      </div>

      {/* 16. 值得学习的商业经验 */}
      <section id="sec-16" className="dossier-section">
        <div className="dossier-section-header">
          <span className="dossier-num">16</span>
          <h3>值得学习的商业经验（可迁移原则）</h3>
        </div>
        <div className="grid-3">
          {company.lessons.map((lesson, idx) => {
            const course = COURSE_MAP[lesson.relatedCourseId];
            return (
              <div key={idx} className="bmc-block" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontWeight: 700, color: 'var(--navy-900)' }}>
                  <CheckCircle2 size={15} color="#1D4ED8" />
                  <span>{lesson.title}</span>
                </div>
                <p style={{ flex: 1 }}>{lesson.detail}</p>
                {course && (
                  <Link to={`/courses?id=${course.id}`} className="badge badge-blue" style={{ alignSelf: 'flex-start' }}>
                    <BookOpen size={11} /> 延伸学习：{course.titleZh.split('：')[0]}
                  </Link>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* 17. 信息来源与更新时间 */}
      <section id="sec-17" className="dossier-section">
        <div className="dossier-section-header">
          <span className="dossier-num">17</span>
          <h3>信息来源与更新时间</h3>
        </div>
        <ul style={{ margin: '0 0 10px', paddingLeft: 18, color: 'var(--ink-secondary)', fontSize: 13.5 }}>
          {company.sources.references.map((ref) => (
            <li key={ref} style={{ marginBottom: 4 }}>
              {ref}
            </li>
          ))}
        </ul>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, fontSize: 12.5, color: 'var(--ink-muted)' }}>
          <span>
            <strong>数据财年口径：</strong>
            {company.sources.dataYear}
          </span>
          <span>
            <strong>档案更新时间：</strong>
            <span className="mono">{company.sources.updatedAt}</span>
          </span>
        </div>
      </section>

      {/* Existing User Notes for This Company */}
      {companyNotes.length > 0 && (
        <section className="dossier-section" style={{ borderColor: 'var(--blue-500)' }}>
          <div className="dossier-section-header">
            <h3>我关于 {company.nameZh} 的本地研究笔记 ({companyNotes.length})</h3>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {companyNotes.map((n) => (
              <div key={n.id} className="bmc-block">
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                  <strong>{n.title}</strong>
                  <span className="mono" style={{ fontSize: 12, color: 'var(--ink-muted)' }}>
                    {n.updatedAt}
                  </span>
                </div>
                <p style={{ whiteSpace: 'pre-wrap' }}>{n.content}</p>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
