/*
# Restrict blog image uploads

1. Storage changes
- Limits the public `blog-images` bucket to 5 MB per file.
- Allows only JPEG, PNG, WebP, and GIF image content types.

2. Security
- Keeps the existing authenticated-only write policies for blog images.
- This protects the storage surface in addition to the upload form's file validation.
*/

UPDATE storage.buckets
SET file_size_limit = 5242880,
    allowed_mime_types = ARRAY['image/jpeg', 'image/png', 'image/webp', 'image/gif']
WHERE id = 'blog-images';
