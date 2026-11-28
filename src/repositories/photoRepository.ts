import { supabase } from '../lib/supabase';
import { AppError } from '../lib/errors';
import { buildPhotoPath, type PhotoFolder } from '../lib/photo';

const BUCKET = 'photos';
const CACHE_SECONDS = '31536000';

/**
 * Завантажує фото у сховище й повертає публічну адресу. Кеш — рік, бо ім'я файлу унікальне й
 * ніколи не перезаписується.
 */
export async function uploadPhoto(folder: PhotoFolder, file: File): Promise<string> {
    const path = buildPhotoPath(folder, file.type);

    const { error } = await supabase.storage.from(BUCKET).upload(path, file, {
        contentType: file.type,
        cacheControl: CACHE_SECONDS,
        upsert: false,
    });

    if (error) {
        throw new AppError('unknown', error);
    }

    return supabase.storage.from(BUCKET).getPublicUrl(path).data.publicUrl;
}
