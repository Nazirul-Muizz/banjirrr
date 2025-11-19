
import { createServerClient } from '@supabase/ssr'
import { cookies } from 'next/headers'

const supabaseUrl ="https://wiljlhypzvfdrtcwvbge.supabase.co";
const supabaseKey ="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6IndpbGpsaHlwenZmZHJ0Y3d2YmdlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjI2MDUzMjUsImV4cCI6MjA3ODE4MTMyNX0.JS9SLi4EFLO_4vjStGxLUo2oV8mnIPYdV93AcUtei0w"

export async function createClient() {
  const cookieStore = await cookies()

  return createServerClient(
    process.env.supabaseUrl!,
    process.env.supabaseKey!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll()
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options)
            )
          } catch {
            // The `setAll` method was called from a Server Component.
            // This can be ignored if you have middleware refreshing
            // user sessions.
          }
        },
      },
    }
  )
}
