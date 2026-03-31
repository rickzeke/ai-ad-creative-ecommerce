import React from 'react';
import { Platform, PLATFORMS } from '../types';

interface PlatformSelectorProps {
  selectedPlatforms: Platform[];
  onChange: (platforms: Platform[]) => void;
}

const PlatformSelector: React.FC<PlatformSelectorProps> = ({ selectedPlatforms, onChange }) => {
  const togglePlatform = (platform: Platform) => {
    if (selectedPlatforms.includes(platform)) {
      onChange(selectedPlatforms.filter(p => p !== platform));
    } else {
      onChange([...selectedPlatforms, platform]);
    }
  };

  const selectAll = () => {
    onChange(Object.keys(PLATFORMS) as Platform[]);
  };

  const clearAll = () => {
    onChange([]);
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <div>
          <h3 className="text-lg font-medium text-gray-700">选择广告发布平台</h3>
          <p className="text-sm text-gray-500">选择您要生成广告创意的平台</p>
        </div>
        <div className="flex space-x-2">
          <button
            onClick={selectAll}
            className="px-3 py-1 text-sm bg-primary-50 text-primary-700 rounded-md hover:bg-primary-100 transition-colors"
          >
            全选
          </button>
          <button
            onClick={clearAll}
            className="px-3 py-1 text-sm bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200 transition-colors"
          >
            清空
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {Object.values(PLATFORMS).map((platform) => (
          <div
            key={platform.id}
            onClick={() => togglePlatform(platform.id)}
            className={`
              relative p-4 rounded-lg border-2 cursor-pointer transition-all
              ${selectedPlatforms.includes(platform.id) 
                ? `border-${platform.id === 'taobao' ? 'platform-taobao' : platform.id === 'douyin' ? 'platform-douyin' : platform.id === 'xiaohongshu' ? 'platform-xiaohongshu' : 'platform-wechat'} bg-${platform.id === 'taobao' ? 'platform-taobao' : platform.id === 'douyin' ? 'platform-douyin' : platform.id === 'xiaohongshu' ? 'platform-xiaohongshu' : 'platform-wechat'}/5`
                : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
              }
            `}
          >
            <div className="flex items-start">
              <div className="text-2xl mr-3">{platform.icon}</div>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <h4 className={`font-medium ${selectedPlatforms.includes(platform.id) ? 'text-gray-800' : 'text-gray-700'}`}>
                    {platform.name}
                  </h4>
                  {selectedPlatforms.includes(platform.id) && (
                    <div className="w-5 h-5 rounded-full bg-green-500 flex items-center justify-center">
                      <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                  )}
                </div>
                <p className="text-sm text-gray-500 mt-1">{platform.description}</p>
                
                <div className="mt-3">
                  <div className="text-xs text-gray-600 mb-1">文案特点：</div>
                  <div className="flex flex-wrap gap-1">
                    {platform.features.map((feature, index) => (
                      <span 
                        key={index}
                        className="px-2 py-1 text-xs rounded bg-gray-100 text-gray-700"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-3 text-xs text-gray-500">
                  字数限制：标题≤{platform.maxLength.title}字，正文≤{platform.maxLength.content}字
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {selectedPlatforms.length > 0 && (
        <div className="mt-4 p-3 bg-primary-50 rounded-lg">
          <div className="flex items-center">
            <div className="text-primary-600 mr-2">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="text-sm text-primary-700">
              已选择 {selectedPlatforms.length} 个平台：{selectedPlatforms.map(p => PLATFORMS[p].name).join('、')}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PlatformSelector;