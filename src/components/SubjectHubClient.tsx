"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  BookOpen,
  CalendarDays,
  FileCode2,
  FileText,
  Flame,
  ListChecks,
  PenTool,
  Presentation,
  Search,
  Sparkles,
  Youtube,
} from "lucide-react";
import SyllabusChecklist from "@/components/SyllabusChecklist";
import ResourceCard from "@/components/ResourceCard";
import VideoCard from "@/components/VideoCard";
import PdfViewerModal from "@/components/PdfViewerModal";
import NotesDisclaimerModal, {
  hasAcceptedNotesDisclaimer,
  markNotesDisclaimerAccepted,
} from "@/components/NotesDisclaimerModal";
import { useAi } from "@/components/ai/AiContext";
import { getSubjectBySlug } from "@/data/subjects";
import {
  RESOURCE_CATEGORIES,
  type ResourceCategory,
  type StudyResource,
  type SubjectSyllabus,
  type VideoResource,
} from "@/types/study";

type TabId = ResourceCategory | "videos" | "syllabus-tracker";

function getTabIcon(id: TabId) {
  switch (id) {
    case "syllabus-tracker":
      return ListChecks;
    case "pyq":
      return FileText;
    case "rg-solved":
      return BookOpen;
    case "digital-notes":
      return FileCode2;
    case "handwritten-notes":
      return PenTool;
    case "teacher-resource":
      return Presentation;
    case "videos":
      return Youtube;
    default:
      return FileText;
  }
}

export default function SubjectHubClient({
  syllabus,
  resources,
  videos,
}: {
  syllabus: SubjectSyllabus;
  resources: StudyResource[];
  videos: VideoResource[];
}) {
  const [activeTab, setActiveTab] = useState<TabId>("syllabus-tracker");
  const [selectedUnit, setSelectedUnit] = useState<1 | 2 | 3 | 4 | "all">("all");
  const [search, setSearch] = useState("");
  const [survivalMode, setSurvivalMode] = useState(false);
  const [previewResource, setPreviewResource] = useState<StudyResource | null>(null);
  const [pendingExternal, setPendingExternal] = useState<StudyResource | null>(null);

  const { openDrawer } = useAi();
  const subjectMeta = getSubjectBySlug(syllabus.subjectSlug);
  const subjectContext = `${syllabus.courseCode} ${syllabus.subjectName}`;

  function handleOpenExternal(res: StudyResource) {
    if (!res.fileUrl) return;
    if (hasAcceptedNotesDisclaimer()) {
      window.open(res.fileUrl, "_blank", "noopener,noreferrer");
      return;
    }
    setPendingExternal(res);
  }

  function handleAcceptDisclaimer() {
    if (!pendingExternal?.fileUrl) {
      setPendingExternal(null);
      return;
    }
    markNotesDisclaimerAccepted();
    const targetUrl = pendingExternal.fileUrl;
    setPendingExternal(null);
    window.open(targetUrl, "_blank", "noopener,noreferrer");
  }

  const showUnitFilter = useMemo(() => {
    if (activeTab === "syllabus-tracker") return true;
    if (activeTab === "videos") {
      return videos.some((v) => !v.isPlaceholder && !v.units.includes("all"));
    }
    return resources.some(
      (r) => r.category === activeTab && !r.isPlaceholder && !r.units.includes("all")
    );
  }, [activeTab, resources, videos]);

  const hasAnyRealInTab = useMemo(() => {
    if (activeTab === "videos") {
      return videos.some((vid) => !vid.isPlaceholder);
    }
    if (activeTab === "syllabus-tracker") return true;
    return resources.some((res) => res.category === activeTab && !res.isPlaceholder);
  }, [resources, videos, activeTab]);

  const filteredResources = useMemo(() => {
    const query = search.trim().toLowerCase();
    return resources.filter((res) => {
      if (res.isPlaceholder) return false;
      if (activeTab !== "syllabus-tracker" && activeTab !== "videos") {
        if (res.category !== activeTab) return false;
      }
      if (
        showUnitFilter &&
        selectedUnit !== "all" &&
        !res.units.includes("all") &&
        !res.units.includes(selectedUnit)
      ) {
        return false;
      }
      if (survivalMode && !res.highYield) return false;
      if (query) {
        const hay = `${res.title} ${res.description ?? ""} ${res.sourceTag ?? ""}`.toLowerCase();
        if (!hay.includes(query)) return false;
      }
      return true;
    });
  }, [resources, activeTab, selectedUnit, survivalMode, search, showUnitFilter]);

  const filteredVideos = useMemo(() => {
    const query = search.trim().toLowerCase();
    return videos.filter((vid) => {
      if (vid.isPlaceholder) return false;
      if (survivalMode && !vid.highYield) return false;
      if (query) {
        const hay = `${vid.title} ${vid.channel} ${vid.description ?? ""}`.toLowerCase();
        if (!hay.includes(query)) return false;
      }
      return true;
    });
  }, [videos, survivalMode, search]);

  const activeCategoryMeta = RESOURCE_CATEGORIES.find((c) => c.id === activeTab);

  return (
    <div className="mx-auto flex w-full max-w-[1280px] flex-1 flex-col">
      {/* Main Subject Vault Column */}
      <div className="flex flex-col gap-5 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
        {/* Subject Header Card */}
        <section className="ink-card-md flex flex-col justify-between gap-4 p-5 lg:flex-row lg:items-center">
          <div>
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
              <span className="rounded-sm bg-light-surface-variant px-2 py-0.5 font-semibold text-light-primary dark:bg-dark-surface-variant dark:text-dark-primary">
                {syllabus.courseCode}
                {subjectMeta?.paperCode ? ` • P. Code ${subjectMeta.paperCode}` : ""}
              </span>
              <Link
                href="/datesheet"
                className="inline-flex items-center gap-1 rounded-sm bg-light-tertiary-container px-2 py-0.5 font-medium text-light-on-tertiary-container"
              >
                <CalendarDays className="h-3 w-3" />
                Exam: {subjectMeta?.examDate ?? "Dec 2026"}
              </Link>
            </div>
            <h1 className="mt-2 font-headline text-2xl font-bold text-light-on-surface sm:text-3xl dark:text-dark-on-surface">
              {syllabus.subjectName} Vault
            </h1>
            <p className="mt-1 max-w-2xl text-xs text-light-on-surface-variant sm:text-sm dark:text-dark-on-surface-variant">
              7-in-1 MDU exam desk: official syllabus checklist, PYQs, RG-style solved
              guides, digital &amp; handwritten notes, teacher docs, and one-shot videos.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setSurvivalMode((v) => !v)}
              className={
                survivalMode
                  ? "ink-btn-primary px-3.5 py-2 text-xs font-semibold"
                  : "ink-btn-secondary px-3.5 py-2 text-xs font-semibold"
              }
            >
              <Flame className="h-3.5 w-3.5" />
              Pass-or-Cry Mode: {survivalMode ? "ON" : "OFF"}
            </button>
            <button
              type="button"
              onClick={() =>
                openDrawer({
                  subjectContext: `${syllabus.courseCode} ${syllabus.subjectName}`,
                  unitContext:
                    selectedUnit === "all" ? "Full Syllabus" : `Unit ${selectedUnit}`,
                  prompt:
                    selectedUnit === "all"
                      ? `Give me a 3-hour emergency revision plan for MDU ${syllabus.subjectName} Units I–IV.`
                      : `Give me the most important MDU questions and answers from Unit ${selectedUnit} of ${syllabus.subjectName}.`,
                  openSidebar: true,
                })
              }
              className="ink-btn-tertiary px-3.5 py-2 text-xs font-semibold"
            >
              <Sparkles className="h-3.5 w-3.5" />
              Ask AI
            </button>
          </div>
        </section>

        {/* Category Tabs */}
        <div className="flex gap-2 overflow-x-auto pb-1.5">
          {RESOURCE_CATEGORIES.map((cat) => {
            const Icon = getTabIcon(cat.id);
            const active = activeTab === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveTab(cat.id)}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded px-3 py-1.5 text-xs font-semibold transition-colors ${
                  active
                    ? "border border-ink-border bg-light-primary text-light-on-primary shadow-ink-sm dark:border-dark-outline dark:bg-dark-primary dark:text-dark-on-primary"
                    : "border border-subtle-border bg-light-surface-container-lowest text-light-on-surface hover:border-ink-border dark:border-dark-outline-variant dark:bg-dark-surface-container-lowest dark:text-dark-on-surface"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {cat.shortLabel}
              </button>
            );
          })}
        </div>

        {/* Unit Filter + Search Bar */}
        <div
          className={`ink-card flex flex-col gap-2.5 p-3 sm:flex-row sm:items-center ${
            showUnitFilter ? "justify-between" : "justify-end"
          }`}
        >
          {showUnitFilter && (
            <div className="flex flex-wrap items-center gap-1.5">
              {(["all", 1, 2, 3, 4] as const).map((unit) => {
                const active = selectedUnit === unit;
                return (
                  <button
                    key={String(unit)}
                    type="button"
                    onClick={() => setSelectedUnit(unit)}
                    className={`rounded-sm px-2.5 py-1 font-mono text-xs font-semibold transition-colors ${
                      active
                        ? "bg-light-tertiary text-light-on-tertiary dark:bg-dark-tertiary dark:text-dark-on-tertiary"
                        : "bg-light-surface-container text-light-on-surface hover:bg-light-surface-container-high dark:bg-dark-surface-container dark:text-dark-on-surface"
                    }`}
                  >
                    {unit === "all" ? "All Units" : `Unit ${unit}`}
                  </button>
                );
              })}
            </div>
          )}

          {activeTab !== "syllabus-tracker" && (
            <div
              className={`relative w-full ${
                showUnitFilter ? "sm:max-w-xs" : "sm:max-w-md"
              }`}
            >
              <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-light-on-surface-variant dark:text-dark-on-surface-variant" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={`Search ${activeCategoryMeta?.shortLabel.toLowerCase() ?? "resources"}...`}
                className="w-full rounded border-2 border-ink-border bg-light-surface-container-lowest py-1.5 pl-8 pr-2.5 text-xs text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary/35 dark:border-dark-outline dark:bg-dark-surface-container-lowest dark:text-dark-on-surface dark:focus-visible:ring-dark-primary/35"
              />
            </div>
          )}
        </div>

        {/* Active Tab Content */}
        {activeTab === "syllabus-tracker" ? (
          <SyllabusChecklist
            syllabus={syllabus}
            selectedUnit={selectedUnit}
            survivalMode={survivalMode}
          />
        ) : activeTab === "videos" ? (
          <div className="space-y-3">
            <p className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {activeCategoryMeta?.description}
            </p>
            {filteredVideos.length === 0 ? (
              <div className="flex min-h-[180px] flex-col items-center justify-center gap-2 rounded-md border-2 border-dashed border-ink-border/40 bg-light-surface-container-lowest p-10 text-center dark:border-dark-outline-variant dark:bg-dark-surface-container-lowest">
                {!hasAnyRealInTab ? (
                  <>
                    <p className="font-headline text-lg font-semibold text-light-on-surface dark:text-dark-on-surface">
                      Coming Soon — Still Cooking
                    </p>
                    <p className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      No videos uploaded here yet.
                    </p>
                    <Link
                      href="/contribute"
                      className="ink-btn-secondary mt-1 px-3.5 py-1.5 text-xs font-semibold"
                    >
                      Share a link →
                    </Link>
                  </>
                ) : (
                  <p className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    Nothing here bro — you&apos;re larping with that filter. Try turning
                    off Pass-or-Cry Mode or selecting &ldquo;All Units&rdquo;.
                  </p>
                )}
              </div>
            ) : (
              <div className="grid gap-4 md:grid-cols-2">
                {filteredVideos.map((vid) => (
                  <VideoCard key={vid.id} video={vid} />
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
                {activeCategoryMeta?.description}
              </p>
              {activeTab === "rg-solved" && (
                <span className="rounded-sm bg-light-surface-variant px-2 py-0.5 font-mono text-[10px] font-semibold text-light-primary dark:bg-dark-surface-variant dark:text-dark-primary">
                  Prefer original/authorized answers over copyrighted RG scans
                </span>
              )}
            </div>

            {filteredResources.length === 0 ? (
              <div className="flex min-h-[180px] flex-col items-center justify-center gap-2 rounded-md border-2 border-dashed border-ink-border/40 bg-light-surface-container-lowest p-10 text-center dark:border-dark-outline-variant dark:bg-dark-surface-container-lowest">
                {!hasAnyRealInTab ? (
                  <>
                    <p className="font-headline text-lg font-semibold text-light-on-surface dark:text-dark-on-surface">
                      Coming Soon — Still Cooking
                    </p>
                    <p className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      No {activeCategoryMeta?.shortLabel.toLowerCase() ?? "resources"}{" "}
                      uploaded yet.
                    </p>
                    <Link
                      href="/contribute"
                      className="ink-btn-secondary mt-1 px-3.5 py-1.5 text-xs font-semibold"
                    >
                      Got files? Contribute →
                    </Link>
                  </>
                ) : (
                  <p className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    Nothing here bro — you&apos;re larping with that filter. Try clearing
                    the search or choosing &ldquo;All Units&rdquo;.
                  </p>
                )}
              </div>
            ) : (
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {filteredResources.map((res) => (
                  <ResourceCard
                    key={res.id}
                    resource={res}
                    onPreview={setPreviewResource}
                    onOpenExternal={handleOpenExternal}
                    onAskAi={(r) =>
                      openDrawer({
                        subjectContext: `${syllabus.courseCode} ${syllabus.subjectName}`,
                        unitContext: r.units.includes("all")
                          ? "Full Syllabus"
                          : `Unit ${r.units.join(", ")}`,
                        prompt: `Help me revise "${r.title}" for MDU B.Tech CSE 5th Sem ${syllabus.subjectName}. Give the most probable exam questions and crisp points.`,
                        openSidebar: true,
                      })
                    }
                  />
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      <PdfViewerModal
        resource={previewResource}
        subjectContext={subjectContext}
        onClose={() => setPreviewResource(null)}
        onOpenExternal={handleOpenExternal}
      />

      <NotesDisclaimerModal
        resourceTitle={pendingExternal?.title ?? null}
        onCancel={() => setPendingExternal(null)}
        onContinue={handleAcceptDisclaimer}
      />
    </div>
  );
}
