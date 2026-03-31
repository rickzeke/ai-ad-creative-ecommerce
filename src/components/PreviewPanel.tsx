import React from 'react';
import { AdCreative, PLATFORMS } from '../types';

interface PreviewPanelProps {
  creatives: AdCreative[];
  onCopy: (creative: AdCreative) => void;
  isLoading: boolean;
}

const PreviewPanel: React.FC<PreviewPanelProps> = ({ creatives, onCopy, isLoading }) => {
  const getPlatformColor = (platform: string) => {
    switch (platform) {
      case 'taobao': return 'bg-platform-taobao';
      case 'douyin': return 'bg-platform-douyin';
      case 'xiaohongshu': return 'bg-platform-xiaohongshu';
      case 'wechat': return 'bg-platform-wechat';
      default: return 'bg-gray-500';
    }
  };

  const getPlatformTextColor = (platform: string) => {
    switch (platform) {
      case 'taobao': return 'text-platform-taobao';
      case 'douyin': return 'text-platform-douyin';
      case 'xiaohongshu': return 'text-platform-xiaohongshu';
      case 'wechat': return 'text-platform-wechat';
      default: return 'text-gray-700';
    }
  };

  const formatTime = (isoString: string) => {
    const date = new Date(isoString);
    return `${date.getHours().toString().padStart(2, '0')}:${date.getMinutes().toString().padStart(2, '0')}`;
  };

  if (isLoading) {
    return (
      <div className="space-y-4">
        <div className="animate-pulse">
          <div className="h-6 bg-gray-200 rounded w-1/3 mb-4"></div>
          {[1, 2, 3].map((i) => (
            <div key={i} className="mb-6 p-4 border border-gray-200 rounded-lg">
              <div className="flex items-center mb-3">
                <div className="h-4 bg-gray-200 rounded w-24"></div>
                <div className="ml-auto h-4 bg-gray-200 rounded w-16"></div>
              </div>
              <div className="h-5 bg-gray-200 rounded w-full mb-2"></div>
              <div className="h-4 bg-gray-200 rounded w-3/4 mb-3"></div>
              <div className="h-8 bg-gray-200 rounded w-full"></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (creatives.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-gray-400 mb-4">
          <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 002.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 00-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75 2.25 2.25 0 00-.1-.664m-5.8 0A2.251 2.251 0 0113.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25zM6.75 12h.008v.008H6.75V12zm0 3h.008v.008H6.75V15zm0 3h.008v.008H6.75V18z" />
          </svg>
        </div>
        <h3 className="text-lg font-medium text-gray-700 mb-2">等待生成创意</h3>
        <p className="text-gray-500 text-sm">
          填写产品信息并选择平台后，点击"生成广告创意"按钮
        </p>
        <p className="text-gray-400 text-xs mt-2">
          AI将为您生成适合各平台的广告文案
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-medium text-gray-700">生成的创意</h3>
        <div className="text-sm text-gray-500">
          共 {creatives.length} 个创意
        </div>
      </div>

      <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2">
        {creatives.map((creative) => (
          <div 
            key={creative.id} 
            className="border border-gray-200 rounded-lg p-4 hover:border-gray-300 transition-colors"
          >
            {/* 平台标识 */}
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center">
                <div className={`w-3 h-3 rounded-full ${getPlatformColor(creative.platform)} mr-2`}></div>
                <span className={`font-medium ${getPlatformTextColor(creative.platform)}`}>
                  {PLATFORMS[creative.platform].name}
                </span>
                <span className="ml-2 text-gray-400">{PLATFORMS[creative.platform].icon}</span>
              </div>
              <div className="text-xs text-gray-500">
                {formatTime(creative.generatedAt)}
              </div>
            </div>

            {/* 标题 */}
            <div className="mb-3">
              <div className="text-xs text-gray-500 mb-1">标题</div>
              <div className="font-medium text-gray-800 bg-gray-50 p-3 rounded border border-gray-100">
                {creative.title}
              </div>
              <div className="text-xs text-gray-400 mt-1 text-right">
                {creative.title.length}/{PLATFORMS[creative.platform].maxLength.title}字
              </div>
            </div>

            {/* 内容 */}
            <div className="mb-4">
              <div className="text-xs text-gray-500 mb-1">正文内容</div>
              <div className="text-gray-700 bg-gray-50 p-3 rounded border border-gray-100 whitespace-pre-wrap">
                {creative.content}
              </div>
              <div className="text-xs text-gray-400 mt-1 text-right">
                {creative.content.length}/{PLATFORMS[creative.platform].maxLength.content}字
              </div>
            </div>

            {/* 标签（小红书特有） */}
            {creative.hashtags.length > 0 && (
              <div className="mb-4">
                <div className="text-xs text-gray-500 mb-1">话题标签</div>
                <div className="flex flex-wrap gap-2">
                  {creative.hashtags.map((tag, index) => (
                    <span 
                      key={index}
                      className="px-2 py-1 text-xs bg-pink-50 text-pink-700 rounded border border-pink-100"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* 平台特点提示 */}
            <div className="mb-4 p-3 bg-gray-50 rounded border border-gray-100">
              <div className="text-xs text-gray-500 mb-1">平台特点</div>
              <div className="text-sm text-gray-700">
                {creative.platform === 'taobao' && '强调产品功能、价格优势、促销信息'}
                {creative.platform === 'douyin' && '短平快、吸引眼球、引导互动'}
                {creative.platform === 'xiaohongshu' && '真实体验、生活场景、好物推荐'}
                {creative.platform === 'wechat' && '建立信任、价值分享、社群互动'}
              </div>
            </div>

            {/* 操作按钮 */}
            <div className="flex justify-end">
              <button
                onClick={() => onCopy(creative)}
                className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors flex items-center"
              >
                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
                复制文案
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* 使用建议 */}
      <div className="mt-6 p-4 bg-yellow-50 rounded-lg border border-yellow-200">
        <h4 className="font-medium text-yellow-800 mb-2 flex items-center">
          <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
          </svg>
          使用建议
        </h4>
        <ul className="text-sm text-yellow-700 space-y-1">
          <li>• 复制文案后，可根据实际需求进行微调</li>
          <li>• 建议搭配高质量产品图片使用</li>
          <li>• 不同平台发布时注意格式要求</li>
          <li>• 可多次生成选择最合适的创意</li>
        </ul>
      </div>
    </div>
  );
};

export default PreviewPanel;