"use client";

import { useEffect, useMemo, useState, useCallback } from "react";
import ReactFlow, {
  Background,
  BackgroundVariant,
  Controls,
  MiniMap,
  useEdgesState,
  useNodesState,
  MarkerType,
  Edge,
  Node,
  Panel,
} from "reactflow";
import "reactflow/dist/style.css";
import ELK, { ElkNode, ElkExtendedEdge } from "elkjs/lib/elk.bundled.js";

type GraphJSON = {
  nodes: { id: string; label: string; position?: { x: number; y: number }; details?: string; group?: string }[];
  edges: { from: string; to: string; label?: string }[];
};

type Props = {
  data?: GraphJSON;
  src?: string;
  title?: string;
  subtitle?: string;
  height?: number;
};

const COLORS = ["#0EA5E9","#22C55E","#F59E0B","#EC4899","#8B5CF6","#EF4444","#14B8A6","#A3E635"];

const elk = new ELK();

async function layoutWithElk(graph: GraphJSON) {
  // نحوّل JSON إلى شكل ELK
  const elkGraph: ElkNode = {
    id: "root",
    layoutOptions: {
      "elk.algorithm": "layered",          // تخطيط طبقات (شجري مرتب)
      "elk.direction": "DOWN",             // من أعلى لأسفل
      "elk.spacing.nodeNode": "40",
      "elk.layered.spacing.nodeNodeBetweenLayers": "60",
      "elk.layered.nodePlacement.bk.fixedAlignment": "CENTER",
      "elk.aspectRatio": "1.6"
    },
    children: graph.nodes.map((n) => ({
      id: n.id,
      width: 160,
      height: 52
    })),
    edges: graph.edges.map((e) => ({
      id: `${e.from}-${e.to}`,
      sources: [e.from],
      targets: [e.to]
    })) as ElkExtendedEdge[]
  };

  const res = await elk.layout(elkGraph);

  // نحسب أقل إحداثي عشان نعمل تمركز (نبدأ من 0,0)
  const minX = Math.min(...(res.children ?? []).map(c => c.x ?? 0));
  const minY = Math.min(...(res.children ?? []).map(c => c.y ?? 0));

  const positions: Record<string, { x: number; y: number }> = {};
  (res.children ?? []).forEach((c) => {
    positions[c.id] = { x: (c.x ?? 0) - minX + 40, y: (c.y ?? 0) - minY + 40 };
  });

  return positions;
}

export default function ConceptMap({
  data,
  src,
  title = "Concept Map",
  subtitle = "Auto-layout (ELK) + node details",
  height = 720,
}: Props) {
  const [graph, setGraph] = useState<GraphJSON | null>(data ?? null);
  const [err, setErr] = useState<string | null>(null);
  const [selected, setSelected] = useState<{ id: string; label: string; details?: string } | null>(null);

  // تحميل من src لو موجود
  useEffect(() => {
    let alive = true;
    async function go() {
      if (data) return;
      if (!src) return;
      try {
        const res = await fetch(src, { cache: "no-store" });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const j = (await res.json()) as GraphJSON;
        if (alive) setGraph(j);
      } catch (e: any) {
        if (alive) setErr(`Failed to load map: ${e.message}`);
      }
    }
    go();
    return () => { alive = false; };
  }, [src, data]);

  const n = graph?.nodes ?? [];
  const e = graph?.edges ?? [];

  // درجة العقدة لتكبير الأهم
  const degreeMap = useMemo(() => {
    const deg = new Map<string, number>();
    e.forEach(ed => {
      deg.set(ed.from, (deg.get(ed.from) ?? 0) + 1);
      deg.set(ed.to, (deg.get(ed.to) ?? 0) + 1);
    });
    return deg;
  }, [e]);

  const maxDegree = useMemo(
    () => Math.max(1, ...Array.from(degreeMap.values(), v => v)),
    [degreeMap]
  );

  // نحصل على مواقع ELK
  const [autoPos, setAutoPos] = useState<Record<string, { x: number; y: number }> | null>(null);
  useEffect(() => {
    if (!graph) return;
    layoutWithElk(graph).then(setAutoPos).catch((e) => setErr(String(e)));
  }, [graph]);

  // بناء النودز بعد ما تجينا مواقع ELK
  const initialNodes: Node[] = useMemo(() => {
    if (!graph) return [];
    return graph.nodes.map((node, i) => {
      const pos = autoPos?.[node.id] ?? node.position ?? { x: 40 + i * 180, y: 40 };
      const deg = degreeMap.get(node.id) ?? 1;
      const weight = 0.9 + (deg / maxDegree) * 0.6;
      const fontSize = Math.round(12 * weight);
      const minWidth = Math.round(140 * weight);
      const color = COLORS[i % COLORS.length];

      return {
        id: node.id,
        position: pos,
        data: { label: node.label, details: node.details },
        style: {
          background: `${color}1A`,
          borderRadius: 12,
          padding: 10,
          fontSize,
          textAlign: "center",
          minWidth,
          color: "#0B1220",
          border: `2px solid ${color}`,
          boxShadow: "0 6px 16px rgba(0,0,0,0.08), 0 1px 3px rgba(0,0,0,0.06)",
        },
        draggable: true,
      } as Node;
    });
  }, [graph, autoPos, degreeMap, maxDegree]);

  const initialEdges: Edge[] = useMemo(() => {
    return e.map((edge, i) => {
      const color = "#475569"; // slate-600
      return {
        id: `${edge.from}-${edge.to}-${i}`,
        source: edge.from,
        target: edge.to,
        label: edge.label,
        labelBgPadding: [6, 2],
        labelBgBorderRadius: 6,
        labelBgStyle: { fill: "#FFFFFF", stroke: "#E5E7EB" },
        style: { stroke: color, strokeWidth: 2 },
        markerEnd: { type: MarkerType.ArrowClosed, color, width: 16, height: 16 },
        interactionWidth: 24,
      } as Edge;
    });
  }, [e]);

  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  // تحديث النودز تلقائي بعد ما توصل مواقع ELK
  useEffect(() => {
    if (!autoPos) return;
    setNodes((prev) =>
      prev.map((n) => (autoPos[n.id] ? { ...n, position: autoPos[n.id]! } : n))
    );
  }, [autoPos, setNodes]);

  const onNodeClick = useCallback((_e: any, node: Node) => {
    const d = node.data as any;
    setSelected({ id: node.id, label: d?.label ?? "", details: d?.details });
  }, []);

  if (err) return <div className="p-4 text-sm text-red-600">{err}</div>;
  if (!graph) return <div className="p-4 text-sm text-gray-500">Loading map…</div>;
  if (!graph.nodes?.length) return <div className="p-4 text-sm text-gray-500">No nodes found.</div>;

  return (
    <div className="w-full rounded-lg border bg-white">
      <div className="p-4 border-b bg-gradient-to-r from-gray-50 to-gray-100">
        <h3 className="text-lg font-semibold text-gray-800">{title}</h3>
        {subtitle && <p className="text-sm text-gray-600">{subtitle}</p>}
      </div>

      <div style={{ height }} className="relative">
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          proOptions={{ hideAttribution: true }}
          fitView
          onInit={(inst) => setTimeout(() => inst.fitView({ padding: 0.2 }), 0)}
          onNodeClick={onNodeClick}
        >
          <Controls />
          <MiniMap nodeStrokeWidth={2} zoomable pannable />
          <Background variant={BackgroundVariant.Dots} gap={20} size={1} />

          {/* بانيل تفاصيل جانبي بسيط */}
          {selected && (
            <Panel position="top-right" className="!p-0">
              <div className="m-2 w-72 rounded-lg border bg-white p-3 shadow">
                <div className="flex items-start justify-between">
                  <h4 className="font-semibold text-gray-800">{selected.label}</h4>
                  <button onClick={() => setSelected(null)} className="text-gray-500 hover:text-gray-800">✕</button>
                </div>
                <p className="mt-2 text-sm text-gray-600 whitespace-pre-wrap">
                  {selected.details || "No extra details."}
                </p>
              </div>
            </Panel>
          )}
        </ReactFlow>
      </div>
    </div>
  );
}
