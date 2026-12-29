import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { BookOpen, CheckCircle2, Circle, HelpCircle, Lightbulb, AlertTriangle } from 'lucide-react';
import { BUSINESS_COURSES, COURSE_MAP } from '../data/courses';
import { BusinessCourse } from '../types/domain';
import { WorkspaceStore } from '../store/useWorkspaceStore';

interface CoursesPageProps {
  store: WorkspaceStore;
}

const CATEGORIES: ('全部' | BusinessCourse['category'])[] = [
  '全部',
  '财务与盈利',
  '护城河与竞争',
  '增长与商业模式',
  '资本与战略',
];

export const CoursesPage: React.FC<CoursesPageProps> = ({ store }) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const paramId = searchParams.get('id');

  const [category, setCategory] = useState<'全部' | BusinessCourse['category']>('全部');
  const [activeId, setActiveId] = useState<string>(
    paramId && COURSE_MAP[paramId] ? paramId : BUSINESS_COURSES[0].id
  );
  const [selectedOption, setSelectedOption] = useState<number | null>(null);

  useEffect(() => {
    if (paramId && COURSE_MAP[paramId]) {
      setActiveId(paramId);
      setSelectedOption(null);
    }
  }, [paramId]);

  const activeCourse = COURSE_MAP[activeId] || BUSINESS_COURSES[0];
  const isCompleted = store.state.completedCourseIds.includes(activeCourse.id);
  const completedCount = store.state.completedCourseIds.length;
  const pct = Math.round((completedCount / BUSINESS_COURSES.length) * 100);

  const visibleCourses =
    category === '全部'
      ? BUSINESS_COURSES
      : BUSINESS_COURSES.filter((c) => c.category === category);

  const selectCourse = (id: string) => {
    setActiveId(id);
    setSelectedOption(null);
    setSearchParams({ id }, { replace: true });
  };

  return (
    <div>
      <div className="page-header">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
          <div>
            <h1 className="page-title">商业基础通识学院 ({BUSINESS_COURSES.length} 门必修课)</h1>
            <p className="page-subtitle">
              从零拆解商业模式、现金流、毛利率、护城河、供应链与资本运作，每课直连真实企业案例。
            </p>
          </div>
          <div style={{ minWidth: 200 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12.5, marginBottom: 4 }}>
              <span>学习进度</span>
              <strong className="mono" style={{ color: 'var(--blue-700)' }}>
                {completedCount}/{BUSINESS_COURSES.length} ({pct}%)
              </strong>
            </div>
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: `${pct}%` }} />
            </div>
          </div>
        </div>
      </div>

      <div className="filter-bar">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            className={`chip ${category === cat ? 'active' : ''}`}
            onClick={() => setCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
          gap: 16,
          alignItems: 'start',
        }}
      >
        {/* Course Catalog List */}
        <div className="card card-tight" style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          <div className="sidebar-group-label" style={{ paddingLeft: 4 }}>
            课程目录 ({visibleCourses.length})
          </div>
          {visibleCourses.map((c) => {
            const done = store.state.completedCourseIds.includes(c.id);
            const isCurrent = c.id === activeCourse.id;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => selectCourse(c.id)}
                style={{
                  textAlign: 'left',
                  padding: '10px 11px',
                  borderRadius: 9,
                  border: isCurrent ? '1px solid var(--blue-600)' : '1px solid var(--border-subtle)',
                  background: isCurrent ? 'var(--blue-50)' : '#FFFFFF',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: 9,
                }}
              >
                <span style={{ marginTop: 2, flexShrink: 0 }}>
                  {done ? (
                    <CheckCircle2 size={16} color="#047857" />
                  ) : (
                    <Circle size={16} color="#94A3B8" />
                  )}
                </span>
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontSize: 11, color: 'var(--ink-muted)', marginBottom: 1 }}>
                    第 {String(c.order).padStart(2, '0')} 课 · {c.category} · {c.readingMinutes} 分钟
                  </div>
                  <div style={{ fontWeight: 700, fontSize: 13.5, color: isCurrent ? 'var(--blue-700)' : 'var(--navy-900)' }}>
                    {c.titleZh}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Lesson Reader */}
        <article className="card" style={{ gridColumn: 'span 2' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 10, marginBottom: 12 }}>
            <div>
              <div style={{ display: 'flex', gap: 6, marginBottom: 6 }}>
                <span className="badge badge-navy mono">第 {String(activeCourse.order).padStart(2, '0')} 课</span>
                <span className="badge badge-blue">{activeCourse.category}</span>
                <span className="badge">{activeCourse.readingMinutes} 分钟精读</span>
              </div>
              <h2 style={{ margin: '0 0 4px', fontSize: 20, color: 'var(--navy-900)' }}>
                {activeCourse.titleZh}
              </h2>
              <div style={{ fontSize: 13, color: 'var(--ink-muted)' }}>{activeCourse.titleEn}</div>
            </div>

            <button
              type="button"
              className={`btn btn-sm ${isCompleted ? 'btn-soft' : 'btn-primary'}`}
              onClick={() => store.toggleCourseCompleted(activeCourse.id)}
            >
              <CheckCircle2 size={15} />
              {isCompleted ? '已完成学习' : '标记为已学完'}
            </button>
          </div>

          <div className="callout" style={{ marginBottom: 14 }}>
            <strong>小白一句话看懂：</strong>
            {activeCourse.oneLineSummary}
          </div>

          <div className="bmc-block" style={{ marginBottom: 14, background: 'var(--navy-900)', color: '#FFFFFF' }}>
            <div style={{ fontSize: 11.5, color: '#93C5FD', fontWeight: 700, marginBottom: 4 }}>
              核心公式 / 分析框架
            </div>
            <div className="mono" style={{ fontSize: 14, fontWeight: 600 }}>
              {activeCourse.formulaOrFramework}
            </div>
          </div>

          <div className="bmc-block" style={{ marginBottom: 16 }}>
            <div className="bmc-block-title">
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                <Lightbulb size={14} /> 生活化类比
              </span>
            </div>
            <p>{activeCourse.plainAnalogy}</p>
          </div>

          <h3 style={{ fontSize: 15.5, color: 'var(--navy-900)', margin: '0 0 10px', display: 'flex', alignItems: 'center', gap: 6 }}>
            <BookOpen size={16} color="#1D4ED8" /> 核心原理拆解
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 18 }}>
            {activeCourse.coreExplanation.map((para, i) => (
              <p key={i} style={{ margin: 0, color: 'var(--ink-secondary)', fontSize: 14.5 }}>
                {para}
              </p>
            ))}
          </div>

          <h3 style={{ fontSize: 15.5, color: 'var(--navy-900)', margin: '0 0 10px' }}>
            真实企业正反案例（点击直达档案）
          </h3>
          <div className="grid-3" style={{ marginBottom: 18 }}>
            {activeCourse.realExamples.map((ex) => (
              <Link
                key={ex.companyId}
                to={`/company/${ex.companyId}`}
                className="bmc-block card-interactive"
                style={{ display: 'block', background: '#FFFFFF' }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                  <strong style={{ color: 'var(--blue-700)', fontSize: 14 }}>{ex.companyName}</strong>
                  <span
                    className={`badge ${
                      ex.type === '正面典范'
                        ? 'badge-green'
                        : ex.type === '反面警示'
                        ? 'badge-rose'
                        : 'badge-blue'
                    }`}
                  >
                    {ex.type}
                  </span>
                </div>
                <p style={{ fontSize: 13 }}>{ex.explanation}</p>
              </Link>
            ))}
          </div>

          <div className="callout callout-warn" style={{ marginBottom: 18 }}>
            <div style={{ fontWeight: 700, marginBottom: 6, display: 'flex', alignItems: 'center', gap: 6 }}>
              <AlertTriangle size={15} /> 新手最常踩的误区
            </div>
            <ul style={{ margin: 0, paddingLeft: 18 }}>
              {activeCourse.beginnerPitfalls.map((p) => (
                <li key={p} style={{ marginBottom: 4 }}>
                  {p}
                </li>
              ))}
            </ul>
          </div>

          {/* Interactive Mini Quiz */}
          <div className="bmc-block" style={{ background: 'var(--surface-subtle)' }}>
            <div style={{ fontWeight: 700, fontSize: 14.5, color: 'var(--navy-900)', marginBottom: 10, display: 'flex', alignItems: 'center', gap: 6 }}>
              <HelpCircle size={16} color="#1D4ED8" /> 随堂思维小测
            </div>
            <p style={{ margin: '0 0 10px', fontWeight: 600 }}>{activeCourse.quiz.question}</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
              {activeCourse.quiz.options.map((opt, idx) => {
                const answered = selectedOption !== null;
                const isCorrect = idx === activeCourse.quiz.correctIndex;
                const isChosen = idx === selectedOption;
                let borderColor = 'var(--border-subtle)';
                let bg = '#FFFFFF';
                if (answered && isCorrect) {
                  borderColor = '#059669';
                  bg = '#ECFDF5';
                } else if (answered && isChosen && !isCorrect) {
                  borderColor = '#E11D48';
                  bg = '#FFF1F2';
                }
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setSelectedOption(idx)}
                    style={{
                      textAlign: 'left',
                      padding: '9px 12px',
                      borderRadius: 8,
                      border: `1px solid ${borderColor}`,
                      background: bg,
                      cursor: 'pointer',
                      fontSize: 13.5,
                      color: 'var(--ink-primary)',
                    }}
                  >
                    <strong className="mono" style={{ marginRight: 8 }}>
                      {String.fromCharCode(65 + idx)}.
                    </strong>
                    {opt}
                  </button>
                );
              })}
            </div>
            {selectedOption !== null && (
              <div
                style={{
                  marginTop: 10,
                  padding: '10px 12px',
                  borderRadius: 8,
                  background:
                    selectedOption === activeCourse.quiz.correctIndex
                      ? 'var(--emerald-50)'
                      : 'var(--amber-50)',
                  fontSize: 13,
                }}
              >
                <strong>
                  {selectedOption === activeCourse.quiz.correctIndex ? '回答正确！' : '思路提示：'}
                </strong>
                {activeCourse.quiz.explanation}
              </div>
            )}
          </div>
        </article>
      </div>
    </div>
  );
};
