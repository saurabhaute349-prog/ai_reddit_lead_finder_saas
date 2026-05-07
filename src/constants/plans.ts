export type PlanId = "trial" | "starter" | "pro"

export const PLANS: Record<
  PlanId,
  { id: PlanId; name: string; priceMonthlyUsd: number }
> = {
  trial: { id: "trial", name: "Trial", priceMonthlyUsd: 0 },
  starter: { id: "starter", name: "Starter", priceMonthlyUsd: 19 },
  pro: { id: "pro", name: "Pro", priceMonthlyUsd: 49 },
}

