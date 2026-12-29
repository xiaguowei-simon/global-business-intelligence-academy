import React, { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import {
  BookOpen,
  Bookmark,
  Building2,
  Clock,
  FileText,
  GitCompare,
  LayoutDashboard,
  LayoutGrid,
  Network,
  Search,
  Users,
  Wifi,
  WifiOff,
} from 'lucide-react';
import { ALL_COMPANIES } from '../data/companies';
import { BUSINESS_COURSES } from '../data/courses';
import { CASE_STUDIES } from '../data/caseStudies';
import { FOUNDERS } from '../data/founders';
import { WorkspaceStore } from '../store/useWorkspaceStore';
import { GlobalSearchModal } from './GlobalSearchModal';

interface LayoutProps {
  store: WorkspaceStore;
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ store, children }) => {
  const [searchOpen, setSearchOpen] = useState(false);
  const [online, setOnline] = useState(() =>
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );

  useEffect(() => {
    const onOnline = () => setOnline(true);
    const onOffline = () => setOnline(false);
    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);

    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      } else if (
        e.key === '/' &&
        document.activeElement?.tagName !== 'INPUT' &&
        document.activeElement?.tagName !== 'TEXTAREA'
      ) {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  return (
    <div className="app-shell">
      <header className="topbar">
        <Link to="/" className="topbar-brand">
          <div className="brand-mark">GBI</div>
          <div className="brand-titles">
            <span className="brand-title">Global Business Intelligence Academy</span>
            <span className="brand-sub">世界商业与品牌研究终端 · 离线知识库</span>
          </div>
        </Link>

        <div className="topbar-actions">
          <button
            type="button"
            className="search-trigger"
            onClick={() => setSearchOpen(true)}
            aria-label="打开全局搜索"
          >
            <Search size={15} />
            <span>全局搜索</span>
            <span className="kbd">⌘K</span>
          </button>

          <span className={`status-pill ${online ? '' : 'offline'}`} title="支持离线学习与本地存储">
            {online ? <Wifi size={13} /> : <WifiOff size={13} />}
            <span>{online ? 'PWA 就绪' : '离线模式'}</span>
          </span>
        </div>
      </header>

      <div className="body-frame">
        <aside className="sidebar" aria-label="主导航">
          <div className="sidebar-group">
            <div className="sidebar-group-label">研究终端</div>
            <NavLink to="/" end className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
              <LayoutDashboard size={17} />
              <span>终端总览</span>
            </NavLink>
            <NavLink
              to="/companies"
              className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
            >
              <Building2 size={17} />
              <span>全球企业数据库</span>
              <span className="nav-badge">{ALL_COMPANIES.length}</span>
            </NavLink>
            <NavLink
              to="/compare"
              className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
            >
              <GitCompare size={17} />
              <span>企业横向对比</span>
              <span className="nav-badge">{store.state.compareCompanyIds.length}</span>
            </NavLink>
            <NavLink
              to="/canvas"
              className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
            >
              <LayoutGrid size={17} />
              <span>商业模式画布</span>
            </NavLink>
          </div>

          <div className="sidebar-group">
            <div className="sidebar-group-label">商业学院与深度研究</div>
            <NavLink
              to="/courses"
              className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
            >
              <BookOpen size={17} />
              <span>商业基础课程</span>
              <span className="nav-badge">
                {store.state.completedCourseIds.length}/{BUSINESS_COURSES.length}
              </span>
            </NavLink>
            <NavLink
              to="/cases"
              className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
            >
              <FileText size={17} />
              <span>商业案例专题</span>
              <span className="nav-badge">{CASE_STUDIES.length}</span>
            </NavLink>
            <NavLink
              to="/chains"
              className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
            >
              <Network size={17} />
              <span>产业链关系图</span>
            </NavLink>
            <NavLink
              to="/timeline"
              className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
            >
              <Clock size={17} />
              <span>百年商业时间轴</span>
            </NavLink>
            <NavLink
              to="/founders"
              className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
            >
              <Users size={17} />
              <span>创始人档案库</span>
              <span className="nav-badge">{FOUNDERS.length}</span>
            </NavLink>
          </div>

          <div className="sidebar-group">
            <div className="sidebar-group-label">个人研究台</div>
            <NavLink
              to="/workspace"
              className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
            >
              <Bookmark size={17} />
              <span>收藏、笔记与清单</span>
              <span className="nav-badge">
                {store.state.bookmarkedCompanyIds.length + store.state.notes.length}
              </span>
            </NavLink>
          </div>

          <div
            style={{
              marginTop: 18,
              padding: 12,
              borderRadius: 10,
              background: 'var(--blue-50)',
              border: '1px solid var(--blue-100)',
              fontSize: 12,
              color: 'var(--navy-900)',
            }}
          >
            <div style={{ fontWeight: 700, marginBottom: 4 }}>事实口径原则</div>
            <div style={{ color: 'var(--ink-secondary)', lineHeight: 1.5 }}>
              全库资料基于公开年报与权威商业史；私有或未披露财务项明确标注，绝不编造数字。
            </div>
          </div>
        </aside>

        <main className="main-content">{children}</main>
      </div>

      <nav className="mobile-bottom-nav" aria-label="移动端快捷导航">
        <NavLink to="/" end className={({ isActive }) => `mobile-nav-link ${isActive ? 'active' : ''}`}>
          <LayoutDashboard size={19} />
          <span>总览</span>
        </NavLink>
        <NavLink
          to="/companies"
          className={({ isActive }) => `mobile-nav-link ${isActive ? 'active' : ''}`}
        >
          <Building2 size={19} />
          <span>企业库</span>
        </NavLink>
        <NavLink
          to="/courses"
          className={({ isActive }) => `mobile-nav-link ${isActive ? 'active' : ''}`}
        >
          <BookOpen size={19} />
          <span>商业课</span>
        </NavLink>
        <NavLink
          to="/compare"
          className={({ isActive }) => `mobile-nav-link ${isActive ? 'active' : ''}`}
        >
          <GitCompare size={19} />
          <span>对比</span>
        </NavLink>
        <NavLink
          to="/workspace"
          className={({ isActive }) => `mobile-nav-link ${isActive ? 'active' : ''}`}
        >
          <Bookmark size={19} />
          <span>研究台</span>
        </NavLink>
      </nav>

      <GlobalSearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </div>
  );
};
