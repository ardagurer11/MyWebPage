-- AI Gallery: one row per image in the Storage bucket.
-- Run once in the Supabase dashboard: SQL Editor -> New query -> paste -> Run.

create table if not exists public.gallery_images (
    id          bigint generated always as identity primary key,
    file_path   text not null unique,            -- path inside the bucket, e.g. 'portraits/knight.png' or 'clips/loop.mp4'
                                                 -- (.mp4, .webm, .m4v and .mov files are shown as videos)
    poster_path text,                            -- optional, videos only: thumbnail image path in the bucket
    title       text,
    description text,
    created_by  text,                            -- the model or tool, e.g. 'DALL·E 3' or 'Renaissance Diffusion'
    prompt      text,
    sort_order  integer not null default 0,      -- lower numbers show first; ties show newest first
    created_at  timestamptz not null default now()
);

-- Anyone can read the gallery; nobody can write to it with the public anon key.
-- (You still add and edit rows in the dashboard, which bypasses these rules.)
alter table public.gallery_images enable row level security;

drop policy if exists "Gallery images are public" on public.gallery_images;
create policy "Gallery images are public"
    on public.gallery_images for select
    to anon, authenticated
    using (true);


-- If you created the table before poster_path existed, add it with:
-- alter table public.gallery_images add column if not exists poster_path text;


-- Optional, after uploading files: create a row for every file in the bucket that doesn't have one yet,
-- then fill in title / description / created_by / prompt in the Table Editor.
-- Replace YOUR_BUCKET_NAME with the bucket's name before running.
--
-- insert into public.gallery_images (file_path, title)
-- select name, regexp_replace(name, '^.*/|\.[^.]+$', '', 'g')
-- from storage.objects
-- where bucket_id = 'YOUR_BUCKET_NAME'
--   and name not like '%.emptyFolderPlaceholder'
-- on conflict (file_path) do nothing;
