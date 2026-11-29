// Supabase connection for the AI Gallery.
// Images live in a public Storage bucket; their titles, descriptions and prompts live in the
// `gallery_images` table (see supabase/gallery_images.sql). The gallery page loads them in the
// visitor's browser, so a new upload shows up without rebuilding the site.

import { createClient } from '@supabase/supabase-js';

// The client adds /rest/v1 itself, so accept the REST endpoint URL from the dashboard as well as the bare project URL
const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim().replace(/\/+$/, '').replace(/\/rest\/v1$/, '');
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const bucket = process.env.NEXT_PUBLIC_SUPABASE_GALLERY_BUCKET;

export const isSupabaseConfigured = Boolean(url && anonKey && bucket);

// The anon key is designed to be public. It can only do what the table's row-level security allows,
// which for gallery_images is reading rows.
const supabase = isSupabaseConfigured
    ? createClient(url, anonKey, { auth: { persistSession: false } })
    : null;

// Files with these extensions are shown as videos; everything else as an image
const VIDEO_EXTENSIONS = /\.(mp4|webm|m4v|mov)$/i;

export async function getGalleryImages() {
    if (!isSupabaseConfigured) {
        throw new Error('Supabase is not configured. Set NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY and NEXT_PUBLIC_SUPABASE_GALLERY_BUCKET in .env.local.');
    }

    const { data, error } = await supabase
        .from('gallery_images')
        .select('id, file_path, poster_path, title, description, created_by, prompt')
        .order('sort_order', { ascending: true })
        .order('created_at', { ascending: false });
    if (error) throw new Error(`Couldn't load gallery_images: ${error.message}`);

    const publicUrl = (path) => supabase.storage.from(bucket).getPublicUrl(path).data.publicUrl;

    return data.map((row) => ({
        id: row.id,
        type: VIDEO_EXTENSIONS.test(row.file_path) ? 'video' : 'image',
        url: publicUrl(row.file_path),
        poster: row.poster_path ? publicUrl(row.poster_path) : null,
        title: row.title,
        description: row.description,
        createdBy: row.created_by,
        prompt: row.prompt,
    }));
}
