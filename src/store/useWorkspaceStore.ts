import { useCallback, useEffect, useState } from 'react';
import {
  CustomResearchList,
  ResearchItemStatus,
  ResearchNote,
  UserWorkspaceState,
} from '../types/domain';

const STORAGE_KEY = 'gbi_academy_workspace_v1';

const DEFAULT_STATE: UserWorkspaceState = {
  bookmarkedCompanyIds: ['apple', 'hermes', 'costco', 'nvidia'],
  completedCourseIds: [],
  bookmarkedCaseIds: [],
  compareCompanyIds: ['apple', 'samsung', 'xiaomi'],
  notes: [
    {
      id: 'welcome-note-1',
      companyId: 'costco',
      companyName: 'Costco 开市客',
      title: '示例笔记：为什么 Costco 主动把毛利率压低？',
      content:
        '学习《商业模式》与《现金流》后发现，Costco 把商品加价压到极低并不是没有竞争力，而是为了锁死 90%+ 的高续费会员年费并实现极快库存周转。后续可以横向对比沃尔玛与亚马逊。',
      tags: ['商业模式', '会员制', '现金流'],
      createdAt: '2026-12-28',
      updatedAt: '2026-12-28',
    },
  ],
  researchLists: [
    {
      id: 'default-list-1',
      name: '新手必读：十大商业模式原型',
      description: '从 10 家最具代表性的全球企业入手，快速理解平台、订阅、奢侈品、制造与零售底层赚钱逻辑。',
      createdAt: '2026-12-28',
      items: [
        { companyId: 'apple', status: 'reading', addedAt: '2026-12-28' },
        { companyId: 'costco', status: 'todo', addedAt: '2026-12-28' },
        { companyId: 'hermes', status: 'todo', addedAt: '2026-12-28' },
        { companyId: 'tsmc', status: 'todo', addedAt: '2026-12-28' },
        { companyId: 'coca-cola', status: 'todo', addedAt: '2026-12-28' },
        { companyId: 'toyota', status: 'todo', addedAt: '2026-12-28' },
        { companyId: 'tencent', status: 'todo', addedAt: '2026-12-28' },
        { companyId: 'nintendo', status: 'todo', addedAt: '2026-12-28' },
      ],
    },
  ],
};

function loadInitialState(): UserWorkspaceState {
  if (typeof window === 'undefined') return DEFAULT_STATE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<UserWorkspaceState>;
    return {
      bookmarkedCompanyIds: Array.isArray(parsed.bookmarkedCompanyIds)
        ? parsed.bookmarkedCompanyIds
        : DEFAULT_STATE.bookmarkedCompanyIds,
      completedCourseIds: Array.isArray(parsed.completedCourseIds)
        ? parsed.completedCourseIds
        : [],
      bookmarkedCaseIds: Array.isArray(parsed.bookmarkedCaseIds)
        ? parsed.bookmarkedCaseIds
        : [],
      compareCompanyIds: Array.isArray(parsed.compareCompanyIds)
        ? parsed.compareCompanyIds.slice(0, 4)
        : DEFAULT_STATE.compareCompanyIds,
      notes: Array.isArray(parsed.notes) ? parsed.notes : DEFAULT_STATE.notes,
      researchLists: Array.isArray(parsed.researchLists)
        ? parsed.researchLists
        : DEFAULT_STATE.researchLists,
    };
  } catch {
    return DEFAULT_STATE;
  }
}

function todayStr(): string {
  return new Date().toISOString().slice(0, 10);
}

export function useWorkspaceStore() {
  const [state, setState] = useState<UserWorkspaceState>(loadInitialState);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors in restricted environments
    }
  }, [state]);

  const toggleCompanyBookmark = useCallback((companyId: string) => {
    setState((prev) => {
      const exists = prev.bookmarkedCompanyIds.includes(companyId);
      return {
        ...prev,
        bookmarkedCompanyIds: exists
          ? prev.bookmarkedCompanyIds.filter((id) => id !== companyId)
          : [companyId, ...prev.bookmarkedCompanyIds],
      };
    });
  }, []);

  const toggleCaseBookmark = useCallback((caseId: string) => {
    setState((prev) => {
      const exists = prev.bookmarkedCaseIds.includes(caseId);
      return {
        ...prev,
        bookmarkedCaseIds: exists
          ? prev.bookmarkedCaseIds.filter((id) => id !== caseId)
          : [caseId, ...prev.bookmarkedCaseIds],
      };
    });
  }, []);

  const toggleCourseCompleted = useCallback((courseId: string) => {
    setState((prev) => {
      const exists = prev.completedCourseIds.includes(courseId);
      return {
        ...prev,
        completedCourseIds: exists
          ? prev.completedCourseIds.filter((id) => id !== courseId)
          : [...prev.completedCourseIds, courseId],
      };
    });
  }, []);

  const toggleCompareCompany = useCallback((companyId: string) => {
    setState((prev) => {
      if (prev.compareCompanyIds.includes(companyId)) {
        return {
          ...prev,
          compareCompanyIds: prev.compareCompanyIds.filter((id) => id !== companyId),
        };
      }
      if (prev.compareCompanyIds.length >= 4) {
        return {
          ...prev,
          compareCompanyIds: [...prev.compareCompanyIds.slice(1), companyId],
        };
      }
      return {
        ...prev,
        compareCompanyIds: [...prev.compareCompanyIds, companyId],
      };
    });
  }, []);

  const setCompareCompanies = useCallback((ids: string[]) => {
    setState((prev) => ({
      ...prev,
      compareCompanyIds: ids.slice(0, 4),
    }));
  }, []);

  const addNote = useCallback(
    (payload: { title: string; content: string; companyId?: string; companyName?: string; tags: string[] }) => {
      const now = todayStr();
      const note: ResearchNote = {
        id: `note-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        title: payload.title.trim() || '未命名研究笔记',
        content: payload.content.trim(),
        companyId: payload.companyId,
        companyName: payload.companyName,
        tags: payload.tags.filter(Boolean),
        createdAt: now,
        updatedAt: now,
      };
      setState((prev) => ({
        ...prev,
        notes: [note, ...prev.notes],
      }));
      return note;
    },
    []
  );

  const updateNote = useCallback(
    (id: string, patch: { title?: string; content?: string; tags?: string[] }) => {
      setState((prev) => ({
        ...prev,
        notes: prev.notes.map((n) =>
          n.id === id
            ? {
                ...n,
                ...patch,
                updatedAt: todayStr(),
              }
            : n
        ),
      }));
    },
    []
  );

  const deleteNote = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      notes: prev.notes.filter((n) => n.id !== id),
    }));
  }, []);

  const createResearchList = useCallback((name: string, description: string) => {
    const list: CustomResearchList = {
      id: `list-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      name: name.trim() || '自定义研究清单',
      description: description.trim(),
      items: [],
      createdAt: todayStr(),
    };
    setState((prev) => ({
      ...prev,
      researchLists: [list, ...prev.researchLists],
    }));
    return list;
  }, []);

  const deleteResearchList = useCallback((listId: string) => {
    setState((prev) => ({
      ...prev,
      researchLists: prev.researchLists.filter((l) => l.id !== listId),
    }));
  }, []);

  const addCompanyToList = useCallback((listId: string, companyId: string) => {
    setState((prev) => ({
      ...prev,
      researchLists: prev.researchLists.map((list) => {
        if (list.id !== listId) return list;
        if (list.items.some((i) => i.companyId === companyId)) return list;
        return {
          ...list,
          items: [...list.items, { companyId, status: 'todo', addedAt: todayStr() }],
        };
      }),
    }));
  }, []);

  const removeCompanyFromList = useCallback((listId: string, companyId: string) => {
    setState((prev) => ({
      ...prev,
      researchLists: prev.researchLists.map((list) =>
        list.id === listId
          ? { ...list, items: list.items.filter((i) => i.companyId !== companyId) }
          : list
      ),
    }));
  }, []);

  const updateListItemStatus = useCallback(
    (listId: string, companyId: string, status: ResearchItemStatus) => {
      setState((prev) => ({
        ...prev,
        researchLists: prev.researchLists.map((list) =>
          list.id === listId
            ? {
                ...list,
                items: list.items.map((item) =>
                  item.companyId === companyId ? { ...item, status } : item
                ),
              }
            : list
        ),
      }));
    },
    []
  );

  const exportWorkspaceJson = useCallback(() => {
    return JSON.stringify(state, null, 2);
  }, [state]);

  const importWorkspaceJson = useCallback((rawJson: string): boolean => {
    try {
      const parsed = JSON.parse(rawJson) as Partial<UserWorkspaceState>;
      if (!parsed || typeof parsed !== 'object') return false;
      setState((prev) => ({
        bookmarkedCompanyIds: Array.isArray(parsed.bookmarkedCompanyIds)
          ? parsed.bookmarkedCompanyIds
          : prev.bookmarkedCompanyIds,
        completedCourseIds: Array.isArray(parsed.completedCourseIds)
          ? parsed.completedCourseIds
          : prev.completedCourseIds,
        bookmarkedCaseIds: Array.isArray(parsed.bookmarkedCaseIds)
          ? parsed.bookmarkedCaseIds
          : prev.bookmarkedCaseIds,
        compareCompanyIds: Array.isArray(parsed.compareCompanyIds)
          ? parsed.compareCompanyIds.slice(0, 4)
          : prev.compareCompanyIds,
        notes: Array.isArray(parsed.notes) ? parsed.notes : prev.notes,
        researchLists: Array.isArray(parsed.researchLists)
          ? parsed.researchLists
          : prev.researchLists,
      }));
      return true;
    } catch {
      return false;
    }
  }, []);

  return {
    state,
    toggleCompanyBookmark,
    toggleCaseBookmark,
    toggleCourseCompleted,
    toggleCompareCompany,
    setCompareCompanies,
    addNote,
    updateNote,
    deleteNote,
    createResearchList,
    deleteResearchList,
    addCompanyToList,
    removeCompanyFromList,
    updateListItemStatus,
    exportWorkspaceJson,
    importWorkspaceJson,
  };
}

export type WorkspaceStore = ReturnType<typeof useWorkspaceStore>;
