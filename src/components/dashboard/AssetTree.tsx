"use client";

import { useCallback, useEffect, useState } from "react";
import type { AssetNode } from "@/types/api";
import { fetchAssetTree } from "@/lib/api/assets";
import { useDashboardStore } from "@/stores/dashboard-store";

function StatusDot({ status }: { status: AssetNode["status"] }) {
  const color =
    status === "ok"
      ? "bg-emerald-400"
      : status === "warning"
        ? "bg-amber-400"
        : "bg-red-500";
  return (
    <span
      className={`inline-block size-2 shrink-0 rounded-full ${color}`}
      title={status}
    />
  );
}

function TreeRows({
  nodes,
  depth,
  expanded,
  toggle,
  selectedId,
  onSelect,
}: {
  nodes: AssetNode[];
  depth: number;
  expanded: Set<string>;
  toggle: (id: string) => void;
  selectedId: string | null;
  onSelect: (id: string) => void;
}) {
  return (
    <ul className={depth === 0 ? "" : "border-l border-zinc-800 pl-2"}>
      {nodes.map((node) => {
        const hasChildren = node.children && node.children.length > 0;
        const isOpen = expanded.has(node.id);
        const isSelected = selectedId === node.id;
        return (
          <li key={node.id} className="select-none py-0.5">
            <div className="flex items-center gap-1">
              {hasChildren ? (
                <button
                  type="button"
                  aria-expanded={isOpen}
                  className="flex size-6 items-center justify-center rounded text-zinc-500 hover:bg-zinc-800 hover:text-zinc-200"
                  onClick={(e) => {
                    e.stopPropagation();
                    toggle(node.id);
                  }}
                >
                  <span className="text-xs">{isOpen ? "▾" : "▸"}</span>
                </button>
              ) : (
                <span className="inline-block w-6" />
              )}
              <button
                type="button"
                onClick={() => onSelect(node.id)}
                className={`flex min-w-0 flex-1 items-center gap-2 rounded-md px-2 py-1 text-left text-sm ${
                  isSelected
                    ? "bg-cyan-950/60 text-cyan-100 ring-1 ring-cyan-700/50"
                    : "text-zinc-300 hover:bg-zinc-800/80"
                }`}
              >
                <StatusDot status={node.status} />
                <span className="truncate">{node.name}</span>
                <span className="ml-auto shrink-0 text-[10px] uppercase text-zinc-500">
                  {node.type}
                </span>
              </button>
            </div>
            {hasChildren && isOpen ? (
              <TreeRows
                nodes={node.children!}
                depth={depth + 1}
                expanded={expanded}
                toggle={toggle}
                selectedId={selectedId}
                onSelect={onSelect}
              />
            ) : null}
          </li>
        );
      })}
    </ul>
  );
}

export function AssetTree() {
  const [tree, setTree] = useState<AssetNode[]>([]);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [expanded, setExpanded] = useState<Set<string>>(
    () => new Set(["factory-1", "sys-cooling", "sys-hvac"]),
  );
  const selectedId = useDashboardStore((s) => s.selectedAssetId);
  const setSelected = useDashboardStore((s) => s.setSelectedAssetId);

  const toggle = useCallback((id: string) => {
    setExpanded((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  useEffect(() => {
    fetchAssetTree()
      .then(setTree)
      .catch(() => setLoadError("Could not load asset tree"));
  }, []);

  if (loadError) {
    return <p className="p-3 text-sm text-red-400">{loadError}</p>;
  }

  if (!tree.length) {
    return <p className="p-3 text-sm text-zinc-500">Loading tree…</p>;
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col overflow-auto p-2">
      <TreeRows
        nodes={tree}
        depth={0}
        expanded={expanded}
        toggle={toggle}
        selectedId={selectedId}
        onSelect={setSelected}
      />
    </div>
  );
}
