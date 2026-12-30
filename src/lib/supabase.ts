import { createClient, type SupabaseClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL?.trim()
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY?.trim()

/** Supabase 환경 변수 두 가지가 모두 있을 때만 true */
export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey)

/**
 * Supabase 클라이언트.
 * 환경 변수가 설정되지 않았으면 null 이고, 화면은 로컬 예시 모드로 동작합니다.
 * (anon key 는 공개되어도 되는 키이며, 실제 데이터 보호는 Supabase RLS 정책으로 합니다.)
 */
export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(supabaseUrl!, supabaseAnonKey!)
  : null
