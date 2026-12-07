import { useEffect, useMemo, useState } from 'react';
import {
  Background,
  BackgroundVariant,
  Controls,
  Handle,
  MarkerType,
  Position,
  ReactFlow,
  type Edge,
  type Node,
  type NodeProps,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import {
  Cpu,
  Database,
  FileOutput,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import type { ArchitectureNodeSpec, ProjectSpec } from '@/data/projects';
import { cn } from '@/utils/cn';
import { StatusBadge } from '@/components/ui/StatusBadge';

type SystemNodeData = {
  spec: ArchitectureNodeSpec;
  selected: boolean;
};

const KIND_META: Record<
  ArchitectureNodeSpec['kind'],
  {
    tag: string;
    border: string;
    badge: 'neutral' | 'success' | 'accent' | 'warning' | 'error';
    Icon: typeof Cpu;
  }
> = {
  input: {
    tag: 'INPUT',
    border: 'border-[#3F3F46]',
    badge: 'neutral',
    Icon: Database,
  },
  deterministic: {
    tag: 'DETERMINISTIC',
    border: 'border-[#22C55E]/40',
    badge: 'success',
    Icon: ShieldCheck,
  },
  retrieval: {
    tag: 'VECTOR / RETRIEVAL',
    border: 'border-[#6366F1]/45',
    badge: 'accent',
    Icon: Cpu,
  },
  llm: {
    tag: 'GEMINI STRUCTURED',
    border: 'border-[#8B5CF6]/50',
    badge: 'accent',
    Icon: Sparkles,
  },
  governance: {
    tag: 'HUMAN GATE',
    border: 'border-[#F59E0B]/45',
    badge: 'warning',
    Icon: UserCheck,
  },
  output: {
    tag: 'OUTPUT',
    border: 'border-[#22C55E]/40',
    badge: 'success',
    Icon: FileOutput,
  },
  refusal: {
    tag: 'REFUSAL / FILTER',
    border: 'border-[#EF4444]/45',
    badge: 'error',
    Icon: ShieldAlert,
  },
};

function SystemNodeCard({ data }: NodeProps<Node<SystemNodeData>>) {
  const { spec, selected } = data;
  const meta = KIND_META[spec.kind];
  const Icon = meta.Icon;

  return (
    <div
      className={cn(
        'w-[215px] rounded-xl border bg-[#18181B] px-3.5 py-3 text-left shadow-panel transition-all',
        selected ? 'border-[#8B5CF6] ring-2 ring-[#8B5CF6]/30' : meta.border
      )}
    >
      <Handle
        type="target"
        position={Position.Left}
        className="!h-2 !w-2 !border-[#27272A] !bg-[#8B5CF6]"
      />
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1 font-mono text-[9.5px] uppercase tracking-wider text-[#A1A1AA]">
          <Icon className="h-3 w-3 text-[#8B5CF6]" aria-hidden="true" />
          {meta.tag}
        </span>
      </div>
      <div className="mt-1.5 text-xs font-semibold leading-snug text-[#FAFAFA]">{spec.label}</div>
      <div className="mt-0.5 truncate font-mono text-[10.5px] text-[#A1A1AA]">{spec.sublabel}</div>
      <Handle
        type="source"
        position={Position.Right}
        className="!h-2 !w-2 !border-[#27272A] !bg-[#8B5CF6]"
      />
    </div>
  );
}

const nodeTypes = {
  systemNode: SystemNodeCard,
};

interface ArchitectureFlowCanvasProps {
  project: ProjectSpec;
  heightClass?: string;
}

export function ArchitectureFlowCanvas({
  project,
  heightClass = 'h-[400px]',
}: ArchitectureFlowCanvasProps) {
  const [selectedNodeId, setSelectedNodeId] = useState<string>(project.nodes[0]?.id ?? '');

  useEffect(() => {
    setSelectedNodeId(project.nodes[0]?.id ?? '');
  }, [project.id, project.nodes]);

  const nodes: Node<SystemNodeData>[] = useMemo(
    () =>
      project.nodes.map((spec) => ({
        id: spec.id,
        type: 'systemNode',
        position: spec.position,
        data: { spec, selected: spec.id === selectedNodeId },
      })),
    [project.nodes, selectedNodeId]
  );

  const edges: Edge[] = useMemo(
    () =>
      project.edges.map((edge) => {
        const strokeColor =
          edge.variant === 'success'
            ? '#22C55E'
            : edge.variant === 'error'
              ? '#EF4444'
              : edge.variant === 'accent'
                ? '#8B5CF6'
                : '#52525B';

        return {
          id: edge.id,
          source: edge.source,
          target: edge.target,
          label: edge.label,
          animated: edge.animated ?? true,
          style: { stroke: strokeColor, strokeWidth: 1.75 },
          labelStyle: { fill: '#D4D4D8', fontSize: 10, fontFamily: 'JetBrains Mono, monospace' },
          labelBgStyle: { fill: '#09090B', fillOpacity: 0.9 },
          labelBgPadding: [6, 3] as [number, number],
          markerEnd: {
            type: MarkerType.ArrowClosed,
            color: strokeColor,
            width: 16,
            height: 16,
          },
        };
      }),
    [project.edges]
  );

  const activeNode = project.nodes.find((n) => n.id === selectedNodeId) ?? project.nodes[0] ?? null;

  return (
    <div className="grid gap-4 lg:grid-cols-12">
      {/* Diagram Area */}
      <div className="lg:col-span-8">
        {/* Desktop & Tablet Interactive React Flow Canvas */}
        <div
          className={cn(
            'hidden sm:block w-full overflow-hidden rounded-xl border border-[#27272A] bg-[#0C0C0F]',
            heightClass
          )}
        >
          <ReactFlow
            key={project.id}
            nodes={nodes}
            edges={edges}
            nodeTypes={nodeTypes}
            onNodeClick={(_, node) => setSelectedNodeId(node.id)}
            fitView
            fitViewOptions={{ padding: 0.22 }}
            minZoom={0.45}
            maxZoom={1.45}
            proOptions={{ hideAttribution: true }}
          >
            <Background variant={BackgroundVariant.Dots} gap={20} size={1} color="#27272A" />
            <Controls showInteractive={false} />
          </ReactFlow>
        </div>

        {/* Mobile-friendly interactive node sequence (<640px) */}
        <div className="space-y-2.5 sm:hidden">
          {project.nodes.map((node, idx) => {
            const meta = KIND_META[node.kind];
            const isSelected = node.id === selectedNodeId;
            return (
              <button
                key={node.id}
                type="button"
                onClick={() => setSelectedNodeId(node.id)}
                className={cn(
                  'w-full rounded-xl border p-3.5 text-left transition-colors',
                  isSelected ? 'border-[#8B5CF6] bg-[#18181B]' : 'border-[#27272A] bg-[#111114]'
                )}
              >
                <div className="flex items-center justify-between gap-2">
                  <StatusBadge label={`${idx + 1}. ${meta.tag}`} variant={meta.badge} />
                  <span className="font-mono text-[10px] text-[#71717A]">{node.sublabel}</span>
                </div>
                <div className="mt-2 text-sm font-semibold text-[#FAFAFA]">{node.label}</div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Node Inspector Panel */}
      <div className="lg:col-span-4">
        {activeNode && (
          <div className="flex h-full flex-col justify-between rounded-xl border border-[#27272A] bg-[#111114] p-5">
            <div>
              <div className="flex items-center justify-between gap-2 border-b border-[#27272A] pb-3">
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#71717A]">
                  Component Inspector
                </span>
                <StatusBadge
                  label={KIND_META[activeNode.kind].tag}
                  variant={KIND_META[activeNode.kind].badge}
                  dot
                />
              </div>

              <h4 className="mt-4 font-display text-lg font-bold text-[#FAFAFA]">
                {activeNode.label}
              </h4>
              <div className="mt-1 inline-block rounded bg-[#09090B] px-2 py-0.5 font-mono text-[11px] text-[#C4B5FD]">
                {activeNode.sublabel}
              </div>

              <div className="mt-4">
                <div className="font-mono text-[10px] uppercase tracking-wider text-[#71717A]">
                  Module Location
                </div>
                <div className="mt-1 break-all font-mono text-xs text-[#E4E4E7]">
                  {activeNode.modulePath}
                </div>
              </div>

              <div className="mt-4">
                <div className="font-mono text-[10px] uppercase tracking-wider text-[#71717A]">
                  Responsibility & Data Flow
                </div>
                <p className="mt-1 text-xs leading-relaxed text-[#A1A1AA]">
                  {activeNode.description}
                </p>
              </div>

              <div className="mt-4 rounded-lg border border-[#27272A] bg-[#09090B] p-3">
                <div className="font-mono text-[10px] uppercase tracking-wider text-[#FBBF24]">
                  Failure Handling
                </div>
                <p className="mt-1 text-xs leading-relaxed text-[#D4D4D8]">
                  {activeNode.failureHandling}
                </p>
              </div>
            </div>

            <div className="mt-4 border-t border-[#27272A] pt-3">
              <div className="font-mono text-[10px] text-[#71717A]">
                Click any node on the canvas to inspect module boundaries and failure modes.
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
