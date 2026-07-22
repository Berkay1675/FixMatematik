import axios from 'axios'

/**
 * Reserved for future non-Supabase HTTP integrations (e.g. payment webhooks,
 * external analytics). All current data access goes through the Supabase
 * client in `services/supabase`.
 */
export const http = axios.create({
  timeout: 15_000,
})
