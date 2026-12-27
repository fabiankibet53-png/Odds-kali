import { createBrowserClient } from '@supabase/ssr'

export const supabase = createBrowserClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
)

export const BETTING_SITES = [
  "SportPesa",
  "Betika",
  "Odibets",
  "MozzartBet",
  "Betway",
  "1xBet",
  "Bet365",
  "Shabiki",
  "Pepeta",
  "Bangbet"
]
