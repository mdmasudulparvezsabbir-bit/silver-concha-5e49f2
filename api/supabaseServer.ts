import dotenv from "dotenv";
dotenv.config();

import { createServerClient, type CookieOptions } from "@supabase/ssr"
import { createClient as createBaseClient } from "@supabase/supabase-js"
import type { Request, Response } from "express"

const rawUrl = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.VITE_SUPABASE_URL || 'qkhskotzicghpmfbmuhd.supabase.co';
const supabaseUrl = rawUrl && !rawUrl.startsWith('http') ? `https://${rawUrl}` : rawUrl;
const supabaseKey = process.env.SUPABASE_ANON_KEY || process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || process.env.VITE_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFraHNrb3R6aWNnaHBtZmJtdWhkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzM1OTg1MzgsImV4cCI6MjA4OTE3NDUzOH0.UDZo1VCNlXMMMEKlZy0ByV5sIfICWBRF_zS5QRiabEw';

export const createClient = (req: Request, res: Response) => {
  if (!supabaseUrl || !supabaseKey) {
    console.error('Missing Supabase environment variables (checked SUPABASE_URL, NEXT_PUBLIC_SUPABASE_URL, VITE_SUPABASE_URL, etc.)');
    return null;
  }

  return createServerClient(
    supabaseUrl,
    supabaseKey,
    {
      db: { schema: 'public' },
      cookies: {
        getAll() {
          return Object.keys(req.cookies).map((name) => ({
            name,
            value: req.cookies[name],
          }))
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              res.cookie(name, value, options as any)
            )
          } catch (error) {
            // Error when attempting to set cookies
          }
        },
      },
    }
  )
};

// Admin client using service role (uses standard supabase-js client)
export const createAdminClient = () => {
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || supabaseKey;
  if (!supabaseUrl || !serviceKey) {
    console.error('Missing Supabase environment variables for Admin client');
    return null;
  }
  
  return createBaseClient(supabaseUrl, serviceKey, { db: { schema: 'public' } });
};
