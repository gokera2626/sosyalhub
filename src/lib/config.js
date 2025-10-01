import { POSTIZ_CONFIG as config } from './config';

export const POSTIZ_CONFIG = {
  url: 'https://postiz-6g02y-u57527.vm.elestio.app',
  apiKey: 'b77b7ee7c24bbfcd12d5319cc915c9fec393f40a208d59a2090983e079440fc3',
};

export async function postizRequest(endpoint, options = {}) {
  const url = `${POSTIZ_CONFIG.url}${endpoint}`;
  
  const config = {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    credentials: 'include',
  };

  try {
    const response = await fetch(url, config);
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || data.error || 'Bir hata oluştu');
    }

    return data;
  } catch (error) {
    console.error('API Hatası:', error);
    throw error;
  }
}