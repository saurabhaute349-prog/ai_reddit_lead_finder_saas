export const RATE_LIMITS = {
  searchRequestsPerMinute: 10,
  otpResendCooldownSeconds: 60,
  groqRequestsPerMinute: 100,
} as const

export const TRIAL_LIMITS = {
  totalLeads: 10,
  totalSearches: 2,
} as const

