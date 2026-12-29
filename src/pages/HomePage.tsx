import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Building2,
  Clock,
  FileText,
  GitCompare,
  LayoutGrid,
  Network,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';
import { ALL_COMPANIES, getCompaniesBySector, getFeaturedCompanies } from '../data/companies';
import { SECTORS } from '../data/sectors';
import { BUSINESS_COURSES } from '../data/courses';
import { CASE_STUDIES } from '../data/caseStudies';
import { FOUNDERS } from '../data/founders';
import { VALUE_CHAINS } from '../data/valueChains';
import { WorkspaceStore } from '../store/useWorkspaceStore';

interface HomePageProps {
  store: WorkspaceStore;
}

export const HomePage: React.FC<HomePageProps> = ({ store }) => {
  const featured = getFeaturedCompanies().slice(0, 8);
  const completedCount = store.state.completedCourseIds.length;
  const progressPct = Math.round((completedCount / BUSINESS_COURSES.length) * 100);

  return (
    <div>
      <section className="terminal-hero">
        <div className="terminal-hero-eyebrow">
          <Sparkles size={14} />
          <span>GLOBAL BUSINESS INTELLIGENCE TERMINAL · 面向商业学习者的专业研究库</span>
        </div>
        <h1>看懂全球 100+ 顶级企业如何赚钱、成长与构建护城河</h1>
        <p>
          告别空洞宣传稿。每家企业均按 17 项标准投研框架建立完整档案，配合 16 节零基础商业通识课、商业模式画布、横向对比矩阵与产业链图谱，纯前端离线可用。
        </p>

        <div className="hero-stats">
          <div className="hero-stat">
            <div className="hero-stat-val">{ALL_COMPANIES.length}</div>
            <div className="hero-stat-label">真实企业 17 维档案</div>
          </div>
          <div className="hero-stat">
            <div className="hero-stat-val">{BUSINESS_COURSES.length}</div>
            <div className="hero-stat-label">商业通识必修课</div>
          </div>
          <div className="hero-stat">
            <div className="hero-stat-val">{CASE_STUDIES.length}</div>
            <div className="hero-stat-label">深度商业案例专题</div>
          </div>
          <div className="hero-stat">
            <div className="hero-stat-val">{FOUNDERS.length}</div>
            <div className="hero-stat-label">传奇创始人决策档案</div>
          </div>
        </div>
      </section>

      {/* Dual-track Beginner Entry + Quick Research Tools */}
      <div className="grid-2" style={{ marginBottom: 18 }}>
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
            <span className="badge badge-blue">新手入门主线</span>
            <span className="mono" style={{ fontSize: 12.5, color: 'var(--blue-700)', fontWeight: 700 }}>
              已完成 {completedCount}/{BUSINESS_COURSES.length} 课 ({progressPct}%)
            </span>
          </div>
          <h2 style={{ margin: '0 0 6px', fontSize: 17, color: 'var(--navy-900)' }}>
            从零打通商业底层语言
          </h2>
          <p style={{ margin: '0 0 12px', fontSize: 13.5, color: 'var(--ink-secondary)' }}>
            先花 15 分钟读懂「商业模式、现金流、毛利率、护城河」，再去拆解苹果、爱马仕、台积电与 CostCo 的财报和战略会豁然开朗。
          </p>
          <div className="progress-bar" style={{ marginBottom: 14 }}>
            <div className="progress-fill" style={{ width: `${progressPct}%` }} />
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            <Link to="/courses" className="btn btn-primary btn-sm">
              <BookOpen size={15} />
              进入商业基础课
            </Link>
            <Link to="/courses?id=business-model" className="btn btn-soft btn-sm">
              第 1 课：商业模式
            </Link>
            <Link to="/courses?id=cash-flow" className="btn btn-soft btn-sm">
              第 2 课：现金流
            </Link>
          </div>
        </div>

        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
            <span className="badge badge-navy">专业研究工具箱</span>
            <span style={{ fontSize: 12, color: 'var(--ink-muted)' }}>支持移动端与离线本地存储</span>
          </div>
          <h2 style={{ margin: '0 0 6px', fontSize: 17, color: 'var(--navy-900)' }}>
            像分析师一样交叉对比与建档
          </h2>
          <p style={{ margin: '0 0 12px', fontSize: 13.5, color: 'var(--ink-secondary)' }}>
            直接并排比较 2–4 家巨头、查看任意企业的 9 格商业模式画布，或在产业链图谱中看清谁拿走了整条链条最多的利润。
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            <Link to="/compare" className="btn btn-secondary btn-sm">
              <GitCompare size={15} />
              横向对比 ({store.state.compareCompanyIds.length})
            </Link>
            <Link to="/canvas" className="btn btn-secondary btn-sm">
              <LayoutGrid size={15} />
              商业模式画布
            </Link>
            <Link to="/chains" className="btn btn-secondary btn-sm">
              <Network size={15} />
              {VALUE_CHAINS.length} 大产业链图谱
            </Link>
            <Link to="/timeline" className="btn btn-secondary btn-sm">
              <Clock size={15} />
              百年时间轴
            </Link>
          </div>
        </div>
      </div>

      {/* Six Industry Sectors */}
      <div className="section-heading">
        <h2>
          <Building2 size={18} color="#1D4ED8" />
          六大核心行业分类
        </h2>
        <Link to="/companies" className="btn btn-ghost btn-sm" style={{ color: 'var(--blue-700)' }}>
          浏览全部 {ALL_COMPANIES.length} 家企业 <ArrowRight size={14} />
        </Link>
      </div>

      <div className="grid-3">
        {SECTORS.map((sector) => {
          const count = getCompaniesBySector(sector.id, true).length;
          return (
            <Link
              key={sector.id}
              to={`/companies?sector=${sector.id}`}
              className="card card-tight card-interactive"
              style={{ display: 'flex', flexDirection: 'column', gap: 8 }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontWeight: 800, fontSize: 15.5, color: 'var(--navy-900)' }}>
                  {sector.nameZh}
                </span>
                <span className="badge badge-blue mono">{count} 家</span>
              </div>
              <div style={{ fontSize: 12, color: 'var(--ink-muted)', marginTop: -4 }}>
                {sector.nameEn}
              </div>
              <p style={{ margin: 0, fontSize: 13, color: 'var(--ink-secondary)' }}>
                {sector.tagline}
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, marginTop: 'auto', paddingTop: 4 }}>
                {sector.keyMetricsFocus.slice(0, 3).map((m) => (
                  <span key={m} className="badge" style={{ fontSize: 11 }}>
                    {m}
                  </span>
                ))}
              </div>
            </Link>
          );
        })}
      </div>

      {/* Featured Companies */}
      <div className="section-heading">
        <h2>
          <ShieldCheck size={18} color="#1D4ED8" />
          标杆企业精选研报
        </h2>
        <Link to="/companies" className="btn btn-ghost btn-sm" style={{ color: 'var(--blue-700)' }}>
          进入企业数据库 <ArrowRight size={14} />
        </Link>
      </div>

      <div className="grid-4">
        {featured.map((c) => (
          <Link
            key={c.id}
            to={`/company/${c.id}`}
            className="card card-tight card-interactive"
            style={{ display: 'flex', flexDirection: 'column', gap: 8 }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 6 }}>
              <div>
                <div style={{ fontWeight: 800, fontSize: 15, color: 'var(--navy-900)' }}>{c.nameZh}</div>
                <div style={{ fontSize: 12, color: 'var(--ink-muted)' }}>{c.nameEn}</div>
              </div>
              <span className="badge badge-blue mono">{c.ticker}</span>
            </div>
            <p style={{ margin: 0, fontSize: 13, color: 'var(--ink-secondary)', flex: 1 }}>
              {c.basicInfo.oneLiner}
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
              {c.competitiveAdvantages.moats.slice(0, 2).map((moat) => (
                <span key={moat} className="badge" style={{ fontSize: 11 }}>
                  {moat}
                </span>
              ))}
            </div>
          </Link>
        ))}
      </div>

      {/* Curated Case Studies & Founders Preview */}
      <div className="grid-2" style={{ marginTop: 22 }}>
        <div>
          <div className="section-heading" style={{ marginTop: 0 }}>
            <h2>
              <FileText size={18} color="#1D4ED8" />
              深度商业案例专题
            </h2>
            <Link to="/cases" className="btn btn-ghost btn-sm" style={{ color: 'var(--blue-700)' }}>
              全部 {CASE_STUDIES.length} 篇 <ArrowRight size={14} />
            </Link>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {CASE_STUDIES.slice(0, 4).map((cs) => (
              <Link
                key={cs.id}
                to={`/cases?id=${cs.id}`}
                className="card card-tight card-interactive"
                style={{ display: 'block' }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, marginBottom: 4 }}>
                  <span className="badge badge-blue">{cs.category}</span>
                  <span style={{ fontSize: 12, color: 'var(--ink-muted)' }}>{cs.readingMinutes} 分钟阅读</span>
                </div>
                <div style={{ fontWeight: 700, fontSize: 14.5, color: 'var(--navy-900)', marginBottom: 4 }}>
                  {cs.title}
                </div>
                <div style={{ fontSize: 13, color: 'var(--ink-secondary)' }}>{cs.subtitle}</div>
              </Link>
            ))}
          </div>
        </div>

        <div>
          <div className="section-heading" style={{ marginTop: 0 }}>
            <h2>
              <Users size={18} color="#1D4ED8" />
              创始人关键决策档案
            </h2>
            <Link to="/founders" className="btn btn-ghost btn-sm" style={{ color: 'var(--blue-700)' }}>
              全部 {FOUNDERS.length} 位 <ArrowRight size={14} />
            </Link>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {FOUNDERS.slice(0, 4).map((f) => (
              <Link
                key={f.id}
                to={`/founders?id=${f.id}`}
                className="card card-tight card-interactive"
                style={{ display: 'block' }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                  <span style={{ fontWeight: 800, fontSize: 14.5, color: 'var(--navy-900)' }}>
                    {f.nameZh}{' '}
                    <span style={{ fontWeight: 500, fontSize: 12.5, color: 'var(--ink-muted)' }}>
                      {f.nameEn}
                    </span>
                  </span>
                  <span className="badge">{f.companyNames[0]}</span>
                </div>
                <div style={{ fontSize: 13, color: 'var(--ink-secondary)' }}>{f.roleSummary}</div>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Factuality Footer Notice */}
      <div className="callout" style={{ marginTop: 22 }}>
        <strong>研究纪律与数据声明：</strong>本平台所有企业档案均基于上市公司公开年报（SEC Form 10-K / 20-F、港交所/欧交所/东交所年报）及公开商业史资料编写；对非上市公司（如 ByteDance、Chanel、IKEA、Rolex、Valve、SHEIN 等）及未单独披露的子业务指标均明确注明披露口径，不编造任何无法证实的财务数字。
      </div>
    </div>
  );
};
