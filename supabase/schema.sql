-- JSLearnia Audio Lounge: run the complete script in Supabase SQL Editor.
create extension if not exists pgcrypto;
create table if not exists public.audio_tracks (
 id uuid primary key default gen_random_uuid(), title text not null, artist text,
 category text not null check (category in ('music','education','podcasts')),
 audio_url text not null, thumbnail_url text, lyrics_url text,
 duration_seconds integer, created_at timestamptz not null default now()
);
create table if not exists public.audio_comments (
 id uuid primary key default gen_random_uuid(), track_id uuid not null references public.audio_tracks(id) on delete cascade,
 user_id uuid not null references auth.users(id) on delete cascade,
 parent_id uuid references public.audio_comments(id) on delete cascade,
 body text not null check (char_length(body) between 1 and 2000), created_at timestamptz not null default now()
);
create table if not exists public.audio_admins (user_id uuid primary key references auth.users(id) on delete cascade);
alter table public.audio_tracks enable row level security;
alter table public.audio_comments enable row level security;
alter table public.audio_admins enable row level security;
drop policy if exists "tracks are public read" on public.audio_tracks;
drop policy if exists "admins manage tracks" on public.audio_tracks;
drop policy if exists "comments are public read" on public.audio_comments;
drop policy if exists "signed-in users add comments" on public.audio_comments;
drop policy if exists "users delete own comments or admins" on public.audio_comments;
drop policy if exists "users read own admin record" on public.audio_admins;
create policy "tracks are public read" on public.audio_tracks for select using (true);
create policy "admins manage tracks" on public.audio_tracks for all to authenticated using (exists(select 1 from public.audio_admins a where a.user_id=auth.uid())) with check (exists(select 1 from public.audio_admins a where a.user_id=auth.uid()));
create policy "comments are public read" on public.audio_comments for select using (true);
create policy "signed-in users add comments" on public.audio_comments for insert to authenticated with check (auth.uid()=user_id);
create policy "users delete own comments or admins" on public.audio_comments for delete to authenticated using (auth.uid()=user_id or exists(select 1 from public.audio_admins a where a.user_id=auth.uid()));
create policy "users read own admin record" on public.audio_admins for select to authenticated using (auth.uid()=user_id);
-- Public-read buckets; writes are restricted to the single user listed in audio_admins.
insert into storage.buckets(id,name,public) values ('audio','audio',true),('thumbnails','thumbnails',true),('lyrics','lyrics',true) on conflict(id) do update set public=true;
drop policy if exists "public can read lounge files" on storage.objects;
drop policy if exists "admins upload lounge files" on storage.objects;
drop policy if exists "admins update lounge files" on storage.objects;
drop policy if exists "admins delete lounge files" on storage.objects;
create policy "public can read lounge files" on storage.objects for select using (bucket_id in ('audio','thumbnails','lyrics'));
create policy "admins upload lounge files" on storage.objects for insert to authenticated with check (bucket_id in ('audio','thumbnails','lyrics') and exists(select 1 from public.audio_admins a where a.user_id=auth.uid()));
create policy "admins update lounge files" on storage.objects for update to authenticated using (bucket_id in ('audio','thumbnails','lyrics') and exists(select 1 from public.audio_admins a where a.user_id=auth.uid())) with check (bucket_id in ('audio','thumbnails','lyrics') and exists(select 1 from public.audio_admins a where a.user_id=auth.uid()));
create policy "admins delete lounge files" on storage.objects for delete to authenticated using (bucket_id in ('audio','thumbnails','lyrics') and exists(select 1 from public.audio_admins a where a.user_id=auth.uid()));
-- After creating your account through Audio Lounge, set your own email below and run this separately:
-- insert into public.audio_admins(user_id) select id from auth.users where email='YOUR-EMAIL-ADDRESS' on conflict do nothing;
