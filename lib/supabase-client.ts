import { createBrowserClient } from "@supabase/ssr";

const supabaseUrl = "https://wiljlhypzvfdrtcwvbge.supabase.co";
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6IndpbGpsaHlwenZmZHJ0Y3d2YmdlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjI2MDUzMjUsImV4cCI6MjA3ODE4MTMyNX0.JS9SLi4EFLO_4vjStGxLUo2oV8mnIPYdV93AcUtei0w";

export const supabase = createBrowserClient(
  supabaseUrl,
  supabaseKey
);