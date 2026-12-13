import type { Department, OfficeState, PropId, Task } from "@shared/ai-office";

// The office reads everything through this interface. Today the only implementation is the
// demo simulation (mockSource.ts). The live version will read the same state from Supabase
// (agents marked `live` get real events) and keep using the simulation for the rest, so the
// components never need to know where the data comes from.

export interface AssignTaskInput {
  agentIds: string[];
  title: string;
  brief?: string;
  priority: Task["priority"];
  deadline?: string;
}

export interface HireInput {
  /** Hire the empty desk of an existing department. */
  departmentId?: string;
  /** Or open a brand-new department with its own room. */
  newDepartment?: { name: string; color: string; props: PropId[]; agentName: string; role: string };
}

export interface OfficeDataSource {
  getState(): OfficeState;
  subscribe(listener: () => void): () => void;
  start(): void;
  stop(): void;
  assignTask(input: AssignTaskInput): string;
  approve(taskId: string): void;
  setPaused(agentId: string, paused: boolean): void;
  hire(input: HireInput): void;
  sendChat(agentId: string, text: string): void;
  /** The office calls this when a handoff animation has finished. */
  handoffArrived(handoffId: string): void;
}

export type { Department };
