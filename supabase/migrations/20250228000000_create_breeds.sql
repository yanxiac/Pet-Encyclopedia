-- 品种表 breeds（用于品种真相列表页 /breed 与详情页 /breed/[slug]）
-- 在 Supabase Dashboard → SQL Editor 中执行本脚本

-- 建表
CREATE TABLE IF NOT EXISTS public.breeds (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT NOT NULL UNIQUE,
  name_zh TEXT,
  name_en TEXT,
  cover_image_urls JSONB DEFAULT '[]'::jsonb,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- 唯一索引（slug 用于 URL）
CREATE UNIQUE INDEX IF NOT EXISTS breeds_slug_key ON public.breeds (slug);

-- 允许匿名读取（与 survival_guides、emergency_cards 一致，品种列表公开）
ALTER TABLE public.breeds ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "breeds_select_all" ON public.breeds;
CREATE POLICY "breeds_select_all"
  ON public.breeds
  FOR SELECT
  TO public
  USING (true);

-- 确保 anon / authenticated 角色可读（PostgREST 使用这些角色）
GRANT SELECT ON public.breeds TO anon;
GRANT SELECT ON public.breeds TO authenticated;

-- 测试数据：雪纳瑞（访问 /breed/schnauzer 可查看详情）
INSERT INTO public.breeds (slug, name_zh, name_en, cover_image_urls)
VALUES (
  'schnauzer',
  '雪纳瑞',
  'Schnauzer',
  '[]'::jsonb
)
ON CONFLICT (slug) DO NOTHING;
