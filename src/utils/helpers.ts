import {LinkPreview} from '../types';

export const linkUtils = {
  isValidUrl(text: string): boolean {
    try {
      const urlPattern =
        /^(https?:\/\/)?(www\.)?[-a-zA-Z0-9@:%._\+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()@:%_\+.~#?&//=]*)/;
      return urlPattern.test(text);
    } catch {
      return false;
    }
  },

  extractUrl(text: string): string | null {
    const urlPattern =
      /(https?:\/\/[^\s]+)|(www\.[^\s]+)|([a-zA-Z0-9-]+\.(com|net|org|io|co|tv|app|dev|me|xyz|info|biz)[^\s]*)/gi;
    const matches = text.match(urlPattern);
    
    if (matches && matches.length > 0) {
      let url = matches[0];
      if (!url.startsWith('http://') && !url.startsWith('https://')) {
        url = 'https://' + url;
      }
      return url;
    }
    return null;
  },

  async fetchLinkPreview(url: string): Promise<LinkPreview | null> {
    try {
      const response = await fetch(url, {
        headers: {
          'User-Agent': 'Mozilla/5.0 (compatible; NoteMobile/1.0)',
        },
      });
      const html = await response.text();
      const domain = this.extractDomain(url);

      const preview: LinkPreview = {
        url: url,
        title: this.extractMetaTag(html, 'og:title') || this.extractTitle(html) || url,
        description: this.extractMetaTag(html, 'og:description') || this.extractMetaTag(html, 'description') || '',
        image: this.extractMetaTag(html, 'og:image') || '',
        domain: domain,
      };

      return preview;
    } catch (error) {
      console.error('Error fetching link preview:', error);
      const domain = this.extractDomain(url);
      return {
        url: url,
        title: domain,
        description: '',
        image: '',
        domain: domain,
      };
    }
  },

  extractDomain(url: string): string {
    try {
      const match = url.match(/^(?:https?:\/\/)?(?:www\.)?([^\/\?]+)/i);
      return match ? match[1] : url;
    } catch {
      return url;
    }
  },

  extractMetaTag(html: string, property: string): string {
    const propertyPattern = new RegExp(
      `<meta[^>]*(?:property|name)=["']${property}["'][^>]*content=["']([^"']*)["']`,
      'i',
    );
    const contentPattern = new RegExp(
      `<meta[^>]*content=["']([^"']*)["'][^>]*(?:property|name)=["']${property}["']`,
      'i',
    );

    const match = html.match(propertyPattern) || html.match(contentPattern);
    return match ? match[1] : '';
  },

  extractTitle(html: string): string {
    const match = html.match(/<title[^>]*>([^<]+)<\/title>/i);
    return match ? match[1].trim() : '';
  },

  getDomainIcon(domain: string): string {
    return `https://www.google.com/s2/favicons?domain=${domain}&sz=128`;
  },

  getPlatformName(url: string): string | null {
    try {
      const domain = this.extractDomain(url).toLowerCase();
      
      if (domain.includes('youtube.com') || domain.includes('youtu.be')) {
        return 'YouTube';
      } else if (domain.includes('instagram.com')) {
        return 'Instagram';
      } else if (domain.includes('twitter.com') || domain.includes('x.com')) {
        return 'Twitter/X';
      } else if (domain.includes('tiktok.com')) {
        return 'TikTok';
      } else if (domain.includes('facebook.com')) {
        return 'Facebook';
      } else if (domain.includes('linkedin.com')) {
        return 'LinkedIn';
      } else if (domain.includes('reddit.com')) {
        return 'Reddit';
      } else if (domain.includes('github.com')) {
        return 'GitHub';
      }
    } catch {
      return null;
    }
    
    return null;
  },
};

export const formatDate = (date: Date): string => {
  const now = new Date();
  const diff = now.getTime() - date.getTime();
  const seconds = Math.floor(diff / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);

  if (seconds < 60) {
    return 'Az önce';
  } else if (minutes < 60) {
    return `${minutes} dakika önce`;
  } else if (hours < 24) {
    return `${hours} saat önce`;
  } else if (days < 7) {
    return `${days} gün önce`;
  } else {
    return date.toLocaleDateString('tr-TR', {
      day: 'numeric',
      month: 'long',
      year: date.getFullYear() !== now.getFullYear() ? 'numeric' : undefined,
    });
  }
};

export const generateId = (): string => {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};
