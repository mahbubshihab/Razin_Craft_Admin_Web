import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export const uploadFile = async (
  file: File,
  bucket: string,
  folder: string
): Promise<string | null> => {
  try {
    const fileExt = file.name.split('.').pop();
    const fileName = `${Date.now()}-${Math.random().toString(36).substring(2, 15)}.${fileExt}`;
    const filePath = `${folder}/${fileName}`;

    const { error } = await supabase.storage
      .from(bucket)
      .upload(filePath, file, {
        cacheControl: '3600',
        upsert: false,
      });

    if (error) {
      console.error('Supabase upload error:', error);
      throw error;
    }

    const { data: publicUrlData } = supabase.storage
      .from(bucket)
      .getPublicUrl(filePath);

    return publicUrlData.publicUrl;
  } catch (error) {
    console.error('Error in uploadFile helper:', error);
    return null;
  }
};

// Custom XHR uploader for real-time progress tracking
export const uploadFileWithProgress = (
  file: File,
  bucket: string,
  folder: string,
  onProgress: (percent: number) => void
): Promise<string | null> => {
  return new Promise((resolve) => {
    try {
      const fileExt = file.name.split('.').pop();
      const fileName = `${Date.now()}-${Math.random().toString(36).substring(2, 15)}.${fileExt}`;
      const filePath = `${folder}/${fileName}`;
      const uploadUrl = `${supabaseUrl}/storage/v1/object/${bucket}/${filePath}`;

      const xhr = new XMLHttpRequest();
      xhr.open('POST', uploadUrl, true);
      
      // Set headers required by Supabase API
      xhr.setRequestHeader('Authorization', `Bearer ${supabaseAnonKey}`);
      xhr.setRequestHeader('apikey', supabaseAnonKey);
      
      // Track upload progress
      xhr.upload.onprogress = (event) => {
        if (event.lengthComputable) {
          const percent = Math.round((event.loaded / event.total) * 100);
          onProgress(percent);
        }
      };

      xhr.onload = () => {
        if (xhr.status === 200 || xhr.status === 201) {
          const publicUrl = `${supabaseUrl}/storage/v1/object/public/${bucket}/${filePath}`;
          resolve(publicUrl);
        } else {
          console.error('Supabase XHR upload error status:', xhr.status, xhr.responseText);
          resolve(null);
        }
      };

      xhr.onerror = () => {
        console.error('Supabase XHR network error');
        resolve(null);
      };

      xhr.send(file);
    } catch (err) {
      console.error('Error in uploadFileWithProgress:', err);
      resolve(null);
    }
  });
};
