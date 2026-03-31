export type Platform = 'taobao' | 'douyin' | 'xiaohongshu' | 'wechat';

export interface ProductInfo {
  name: string;
  category: string;
  price: string;
  features: string;
  targetAudience: string;
  sellingPoints: string;
}

export interface AdCreative {
  id: string;
  platform: Platform;
  title: string;
  content: string;
  hashtags: string[];
  generatedAt: string;
}

export interface PlatformConfig {
  id: Platform;
  name: string;
  description: string;
  icon: string;
  color: string;
  maxLength: {
    title: number;
    content: number;
  };
  features: string[];
}

export const PLATFORMS: Record<Platform, PlatformConfig> = {
  taobao: {
    id: 'taobao',
    name: '淘宝/天猫',
    description: '电商平台，注重产品详情和促销信息',
    icon: '🛍️',
    color: '#ff4400',
    maxLength: {
      title: 30,
      content: 500
    },
    features: ['促销文案', '产品详情', '价格优势', '限时优惠']
  },
  douyin: {
    id: 'douyin',
    name: '抖音',
    description: '短视频平台，注重吸引眼球和快速传播',
    icon: '🎵',
    color: '#000000',
    maxLength: {
      title: 20,
      content: 200
    },
    features: ['短平快文案', '热门话题', '互动引导', '视觉冲击']
  },
  xiaohongshu: {
    id: 'xiaohongshu',
    name: '小红书',
    description: '生活方式社区，注重真实分享和种草',
    icon: '📕',
    color: '#ff2442',
    maxLength: {
      title: 25,
      content: 300
    },
    features: ['真实体验', '生活场景', '好物推荐', '话题标签']
  },
  wechat: {
    id: 'wechat',
    name: '微信视频号',
    description: '社交平台，注重信任和关系维护',
    icon: '💬',
    color: '#07c160',
    maxLength: {
      title: 25,
      content: 400
    },
    features: ['信任建立', '价值分享', '社群互动', '品牌故事']
  }
};