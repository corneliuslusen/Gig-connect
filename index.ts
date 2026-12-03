export type Currency = "USD" | "KES";
export type Job = {
  id: string;
  title: string;
  category: string;
  description: string;
  budgetUsd: number;
  location: string;
  type: "Fixed price" | "Hourly";
  posted: string;
};

export const demoJobs: Job[] = [
  { id: "job-101", title: "Create a modern business logo", category: "Design", description: "Design a clean, memorable logo and provide editable source files.", budgetUsd: 120, location: "Remote · Worldwide", type: "Fixed price", posted: "2 hours ago" },
  { id: "job-102", title: "Write SEO articles for a travel website", category: "Writing", description: "Write two original, well-researched articles with clear headings.", budgetUsd: 80, location: "Remote · Worldwide", type: "Fixed price", posted: "5 hours ago" },
  { id: "job-103", title: "Build a responsive landing page", category: "Development", description: "Create a responsive landing page with a contact form and polished layout.", budgetUsd: 450, location: "Remote · Worldwide", type: "Fixed price", posted: "Yesterday" },
  { id: "job-104", title: "Edit short-form social videos", category: "Video", description: "Edit five vertical clips with captions, transitions and clean audio.", budgetUsd: 150, location: "Remote · Worldwide", type: "Fixed price", posted: "Yesterday" }
];

export const commissionRate = 0.10;
export function splitJobAmount(amountUsd: number) {
  const cents = Math.round(amountUsd * 100);
  const fee = Math.round(cents * commissionRate);
  return { totalCents: cents, platformFeeCents: fee, freelancerCents: cents - fee };
}

export async function apiRequest<T>(baseUrl: string, path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${baseUrl.replace(/\/$/, "")}${path}`, {
    ...init,
    headers: { "Content-Type": "application/json", ...(init?.headers || {}) }
  });
  if (!response.ok) throw new Error(`API request failed (${response.status})`);
  return response.json() as Promise<T>;
}
