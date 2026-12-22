export type SectionId =
  | 'hero' | 'day' | 'problems' | 'evidence' | 'law' | 'gap'
  | 'layer' | 'q1' | 'try' | 'benefits' | 'why' | 'talk';

export interface Link { label: string; url: string }
export interface Source { id: number; label: string; url: string; also?: (Link & { prefix: string })[]; links?: Link[] }
export interface Stat { value: number; suffix: string; label: string; attribution: string; sourceId: number }
export interface Case { brand: string; when?: string; summary: string; sourceId: number; also?: number[] }
export interface TimelineStep { time: string; minutes: number; lost: boolean; text: string }
export interface Problem { title: string; description: string; whoItHits: string; whatItCosts: string }
export interface Tool { name: string; note?: string; strongAt: string; fallsShort: string; sourceId: number }
export interface OntologyNode { id: string; label: string; definition: string; x: number; y: number; centre?: boolean }
export interface OntologyEdge { from: string; to: string; label: string }
export interface OntologyBranch { id: string; title: string; nodes: string[]; body: string }
export interface Capability { release: 'R1' | 'R2' | 'R3'; title: string; body: string }
export interface Benefit { metric: string; today: string; proof: string }
export interface Pillar { title: string; role: string; points: string[] }
export interface WhyStat { prefix?: string; value: number; suffix: string; label: string }
export interface Need { need: string; skill: string; shown: string[]; forBdam: string }
export interface PlanStep { day: number; title: string; points: string[] }
