import { useState } from 'react';
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { Check, FileText, ShieldAlert, ShieldCheck, X } from 'lucide-react';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { cn } from '@/utils/cn';

const ATTENDANCE_75 = [
  { category: 'Low Att.', count: 9 },
  { category: 'Invalid Att.', count: 3 },
  { category: 'Duplicate', count: 2 },
  { category: 'Missing ID', count: 1 },
  { category: 'Missing Name', count: 1 },
];

const ATTENDANCE_85 = [
  { category: 'Low Att.', count: 12 },
  { category: 'Invalid Att.', count: 3 },
  { category: 'Duplicate', count: 2 },
  { category: 'Missing ID', count: 1 },
  { category: 'Missing Name', count: 1 },
];

function WorkflowPreview() {
  const [threshold, setThreshold] = useState<75 | 85>(75);
  const data = threshold === 75 ? ATTENDANCE_75 : ATTENDANCE_85;
  const validCount = threshold === 75 ? 19 : 16;
  const exceptionCount = threshold === 75 ? 16 : 19;

  return (
    <div className="rounded-xl border border-[#27272A] bg-[#111114] p-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#27272A] pb-3">
        <div>
          <div className="font-mono text-[10px] uppercase tracking-wider text-[#71717A]">
            sample_data/employee_attendance.csv (35 rows)
          </div>
          <div className="text-xs font-medium text-[#FAFAFA]">Deterministic Rule Engine Output</div>
        </div>
        <div className="flex items-center gap-1 rounded-lg border border-[#27272A] bg-[#09090B] p-0.5">
          {([75, 85] as const).map((val) => (
            <button
              key={val}
              type="button"
              onClick={() => setThreshold(val)}
              className={cn(
                'rounded-md px-2.5 py-1 font-mono text-[11px] transition-colors',
                threshold === val
                  ? 'bg-[#8B5CF6] text-[#FAFAFA]'
                  : 'text-[#A1A1AA] hover:text-[#FAFAFA]'
              )}
            >
              Threshold {val}%
            </button>
          ))}
        </div>
      </div>

      <div className="mt-3 grid grid-cols-3 gap-2">
        <div className="rounded-lg border border-[#27272A] bg-[#18181B] px-3 py-2">
          <div className="font-mono text-[10px] text-[#71717A]">TOTAL</div>
          <div className="font-display text-lg font-bold text-[#FAFAFA]">35</div>
        </div>
        <div className="rounded-lg border border-[#27272A] bg-[#18181B] px-3 py-2">
          <div className="font-mono text-[10px] text-[#71717A]">VALID</div>
          <div className="font-display text-lg font-bold text-[#4ADE80]">{validCount}</div>
        </div>
        <div className="rounded-lg border border-[#27272A] bg-[#18181B] px-3 py-2">
          <div className="font-mono text-[10px] text-[#71717A]">EXCEPTIONS</div>
          <div className="font-display text-lg font-bold text-[#FBBF24]">{exceptionCount}</div>
        </div>
      </div>

      <div className="mt-4 h-44 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 6, right: 8, left: -24, bottom: 0 }}>
            <CartesianGrid stroke="#27272A" strokeDasharray="3 3" vertical={false} />
            <XAxis
              dataKey="category"
              tick={{ fill: '#A1A1AA', fontSize: 10 }}
              axisLine={{ stroke: '#27272A' }}
              tickLine={false}
            />
            <YAxis
              tick={{ fill: '#71717A', fontSize: 10 }}
              axisLine={false}
              tickLine={false}
              allowDecimals={false}
            />
            <Tooltip
              cursor={{ fill: 'rgba(139,92,246,0.08)' }}
              contentStyle={{
                backgroundColor: '#18181B',
                borderColor: '#27272A',
                borderRadius: '8px',
                fontSize: '12px',
                color: '#FAFAFA',
              }}
            />
            <Bar dataKey="count" fill="#8B5CF6" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

type HitlStatus = 'Pending' | 'Approved' | 'Rejected';

function ReviewHitlPreview() {
  const [statuses, setStatuses] = useState<Record<string, HitlStatus>>({
    REV005: 'Pending',
    REV007: 'Approved',
  });

  const sampleItems = [
    {
      id: 'REV005',
      sentiment: 'Negative' as const,
      theme: 'Delivery Speed',
      review:
        'Slow room service—waited over 50 minutes for a simple sandwich. Staff seemed overwhelmed.',
      draft:
        'Thank you for sharing your feedback. We sincerely apologize for the 50-minute wait for room service and are sharing this with our hospitality team for review.',
    },
    {
      id: 'REV007',
      sentiment: 'Mixed' as const,
      theme: 'Food Quality',
      review:
        'Great location and polite staff, but the food quality at dinner was mediocre and overpriced.',
      draft:
        'We appreciate your kind words about our location and staff, and we apologize that dinner did not meet expectations. Your comments have been passed to our culinary team.',
    },
  ];

  return (
    <div className="rounded-xl border border-[#27272A] bg-[#111114] p-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#27272A] pb-3">
        <div>
          <div className="font-mono text-[10px] uppercase tracking-wider text-[#71717A]">
            Response Management (HITL)
          </div>
          <div className="text-xs font-medium text-[#FAFAFA]">
            Mandatory Approval Queue (Never Auto-Published)
          </div>
        </div>
        <StatusBadge label="Human Gate Active" variant="accent" dot />
      </div>

      <div className="mt-3 space-y-3">
        {sampleItems.map((item) => {
          const st = statuses[item.id] ?? 'Pending';
          const badgeVar = st === 'Approved' ? 'success' : st === 'Rejected' ? 'error' : 'warning';
          return (
            <div key={item.id} className="rounded-lg border border-[#27272A] bg-[#18181B] p-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <code className="font-mono text-xs text-[#C4B5FD]">{item.id}</code>
                  <StatusBadge
                    label={item.sentiment}
                    variant={item.sentiment === 'Negative' ? 'error' : 'warning'}
                  />
                  <span className="rounded bg-[#09090B] px-1.5 py-0.5 font-mono text-[10px] text-[#A1A1AA]">
                    {item.theme}
                  </span>
                </div>
                <StatusBadge label={`Status: ${st}`} variant={badgeVar} dot />
              </div>
              <p className="mt-2 text-xs text-[#A1A1AA]">"{item.review}"</p>
              <div className="mt-2 rounded border border-[#27272A] bg-[#09090B] p-2.5 text-xs text-[#E4E4E7]">
                <span className="font-mono text-[10px] uppercase text-[#71717A]">AI Draft: </span>
                {item.draft}
              </div>
              <div className="mt-2.5 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setStatuses((p) => ({ ...p, [item.id]: 'Approved' }))}
                  className={cn(
                    'inline-flex items-center gap-1 rounded border px-2.5 py-1 font-mono text-[11px] transition-colors',
                    st === 'Approved'
                      ? 'border-[#22C55E]/50 bg-[#22C55E]/15 text-[#4ADE80]'
                      : 'border-[#27272A] bg-[#111114] text-[#A1A1AA] hover:text-[#FAFAFA]'
                  )}
                >
                  <Check className="h-3 w-3" aria-hidden="true" />
                  Approve
                </button>
                <button
                  type="button"
                  onClick={() => setStatuses((p) => ({ ...p, [item.id]: 'Rejected' }))}
                  className={cn(
                    'inline-flex items-center gap-1 rounded border px-2.5 py-1 font-mono text-[11px] transition-colors',
                    st === 'Rejected'
                      ? 'border-[#EF4444]/50 bg-[#EF4444]/15 text-[#F87171]'
                      : 'border-[#27272A] bg-[#111114] text-[#A1A1AA] hover:text-[#FAFAFA]'
                  )}
                >
                  <X className="h-3 w-3" aria-hidden="true" />
                  Reject
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function CampusRagPreview() {
  const [queryIdx, setQueryIdx] = useState<0 | 1>(0);

  const scenarios = [
    {
      label: 'Grounded Query',
      question: 'What is the minimum attendance requirement?',
      distance: 0.21,
      refused: false,
      citation: 'campus_handbook.pdf — Page 1',
      answer:
        'All undergraduate students must maintain at least 75% attendance in each course. Medical condonation applies between 65% and 74% with a certified medical certificate within 5 working days [campus_handbook.pdf, Page 1].',
    },
    {
      label: 'Out-of-Scope Query',
      question: 'What is the hostel gate curfew on weekends?',
      distance: 0.78,
      refused: true,
      citation: 'None <= 0.55',
      answer: "I don't know based on the available documents.",
    },
  ];

  const active = scenarios[queryIdx];

  return (
    <div className="rounded-xl border border-[#27272A] bg-[#111114] p-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#27272A] pb-3">
        <div>
          <div className="font-mono text-[10px] uppercase tracking-wider text-[#71717A]">
            Threshold Gate (max_cosine_distance = 0.55)
          </div>
          <div className="text-xs font-medium text-[#FAFAFA]">
            Grounded Answer vs. Pre-LLM Refusal
          </div>
        </div>
        <div className="flex items-center gap-1 rounded-lg border border-[#27272A] bg-[#09090B] p-0.5">
          {scenarios.map((s, idx) => (
            <button
              key={s.label}
              type="button"
              onClick={() => setQueryIdx(idx as 0 | 1)}
              className={cn(
                'rounded-md px-2.5 py-1 font-mono text-[11px] transition-colors',
                queryIdx === idx
                  ? idx === 1
                    ? 'bg-[#EF4444]/20 text-[#F87171]'
                    : 'bg-[#8B5CF6] text-[#FAFAFA]'
                  : 'text-[#A1A1AA] hover:text-[#FAFAFA]'
              )}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-3 space-y-2.5">
        <div className="rounded-lg border border-[#27272A] bg-[#18181B] p-3">
          <div className="font-mono text-[10px] uppercase text-[#71717A]">User Question</div>
          <div className="mt-1 text-xs font-medium text-[#FAFAFA]">{active.question}</div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[#27272A] bg-[#09090B] px-3 py-2">
          <span className="font-mono text-[11px] text-[#A1A1AA]">
            Best ChromaDB Hit Cosine Distance:{' '}
            <strong className={active.refused ? 'text-[#F87171]' : 'text-[#4ADE80]'}>
              {active.distance.toFixed(2)}
            </strong>{' '}
            (limit 0.55)
          </span>
          <StatusBadge
            label={active.refused ? 'LLM Skipped (Refused)' : 'Threshold Passed'}
            variant={active.refused ? 'error' : 'success'}
            dot
          />
        </div>

        <div
          className={cn(
            'rounded-lg border p-3',
            active.refused
              ? 'border-[#EF4444]/35 bg-[#EF4444]/[0.06]'
              : 'border-[#22C55E]/30 bg-[#22C55E]/[0.04]'
          )}
        >
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[#FAFAFA]">
              {active.refused ? (
                <ShieldAlert className="h-3.5 w-3.5 text-[#EF4444]" aria-hidden="true" />
              ) : (
                <ShieldCheck className="h-3.5 w-3.5 text-[#22C55E]" aria-hidden="true" />
              )}
              {active.refused ? 'REFUSAL_MESSAGE' : 'Grounded Response'}
            </span>
            <span className="inline-flex items-center gap-1 font-mono text-[10px] text-[#A1A1AA]">
              <FileText className="h-3 w-3" aria-hidden="true" />
              {active.citation}
            </span>
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-[#E4E4E7]">{active.answer}</p>
        </div>
      </div>
    </div>
  );
}

function ResearchFactCheckPreview() {
  const claims = [
    {
      figure: '42%',
      desc: 'YoY EV sales growth in India (FY2024)',
      source: 'NITI Aayog Brief',
      status: 'Verified' as const,
      variant: 'success' as const,
      included: true,
    },
    {
      figure: '68%',
      desc: 'Tata Motors passenger EV market share',
      source: 'SMEV OEM Report',
      status: 'Verified' as const,
      variant: 'success' as const,
      included: true,
    },
    {
      figure: '50 GWh',
      desc: 'ACC PLI domestic cell capacity target (figure only)',
      source: 'IESA Demand Survey',
      status: 'Pending Verification' as const,
      variant: 'warning' as const,
      included: false,
    },
    {
      figure: '99%',
      desc: 'Unmatched or fabricated URL statistic',
      source: 'https://fake-url.example.com',
      status: 'Unsupported' as const,
      variant: 'error' as const,
      included: false,
    },
  ];

  return (
    <div className="rounded-xl border border-[#27272A] bg-[#111114] p-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#27272A] pb-3">
        <div>
          <div className="font-mono text-[10px] uppercase tracking-wider text-[#71717A]">
            fact_checker.py // Claim-to-Source Matrix
          </div>
          <div className="text-xs font-medium text-[#FAFAFA]">
            Only "Verified" claims enter ReportLab PDF synthesis
          </div>
        </div>
        <StatusBadge label="4-State Taxonomy" variant="accent" />
      </div>

      <div className="mt-3 space-y-2">
        {claims.map((c) => (
          <div
            key={c.figure + c.source}
            className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[#27272A] bg-[#18181B] px-3 py-2"
          >
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs font-bold text-[#C4B5FD]">{c.figure}</span>
                <span className="truncate text-xs text-[#FAFAFA]">{c.desc}</span>
              </div>
              <div className="mt-0.5 font-mono text-[10px] text-[#71717A]">{c.source}</div>
            </div>
            <div className="flex items-center gap-2">
              <StatusBadge label={c.status} variant={c.variant} dot />
              <span className="font-mono text-[10px] text-[#71717A]">
                {c.included ? 'In Brief' : 'Excluded'}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[#27272A] bg-[#09090B] px-3 py-2 font-mono text-[10px] text-[#A1A1AA]">
        <span>
          Supported literal states: Verified, Pending Verification, Unsupported, Conflicting Sources
        </span>
      </div>
    </div>
  );
}

export function ProjectPreviewVisual({ projectId }: { projectId: string }) {
  switch (projectId) {
    case 'workflow':
      return <WorkflowPreview />;
    case 'reviews':
      return <ReviewHitlPreview />;
    case 'campus':
      return <CampusRagPreview />;
    case 'research':
      return <ResearchFactCheckPreview />;
    default:
      return null;
  }
}
