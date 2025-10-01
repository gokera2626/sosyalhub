import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { POSTIZ_CONFIG } from './config';

export function cn(...inputs) {
	return twMerge(clsx(inputs));
}

export async function uploadMedia(file) {
  try {
    const token = localStorage.getItem('auth_token');
    
    const formData = new FormData();
    formData.append('file', file);

    const response = await fetch(`${POSTIZ_CONFIG.url}/api/upload`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
      },
      body: formData,
      credentials: 'include',
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'Yükleme başarısız');
    }

    return data;
  } catch (error) {
    console.error('Upload hatası:', error);
    throw error;
  }
}