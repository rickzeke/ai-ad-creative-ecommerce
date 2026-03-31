import React, { useState } from 'react';
import './App.css';
import PlatformSelector from './components/PlatformSelector';
import ProductForm from './components/ProductForm';
import PreviewPanel from './components/PreviewPanel';
import { Platform, ProductInfo, AdCreative } from './types';

function App() {
  const [selectedPlatforms, setSelectedPlatforms] = useState<Platform[]>(['taobao', 'douyin', 'xiaohongshu']);
  const [productInfo, setProductInfo] = useState<ProductInfo>({
    name: '',
    category: '',
    price: '',
    features: '',
    targetAudience: '',
    sellingPoints: ''
  });
  const [generatedCreatives, setGeneratedCreatives] = useState<AdCreative[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);

  const handlePlatformChange = (platforms: Platform[]) => {
    setSelectedPlatforms(platforms);
  };

  const handleProductInfoChange = (info: ProductInfo) => {
    setProductInfo(info);
  };

  const handleGenerate = async () => {
    if (!productInfo.name || !productInfo.category) {
      alert('请填写产品名称和类别');
      return;
    }

    setIsGenerating(true);
    
    // 模拟AI生成延迟
    setTimeout(() => {
      const mockCreatives: AdCreative[] = selectedPlatforms.map(platform => ({
        id: `${platform}-${Date.now()}`,
        platform,
        title: `【${productInfo.name}】${platform === 'taobao' ? '限时特惠！' : platform === 'douyin' ? '刷到就是赚到！' : '小红书爆款推荐！'}`,
        content: `这款${productInfo.name}真的太棒了！${productInfo.features || '功能齐全，品质保证'}。${productInfo.sellingPoints || '性价比超高，值得入手！'}`,
        hashtags: platform === 'xiaohongshu' ? ['#好物推荐', '#生活必备', '#购物分享'] : [],
        generatedAt: new Date().toISOString()
      }));
      
      setGeneratedCreatives(mockCreatives);
      setIsGenerating(false);
    }, 1500);
  };

  const handleCopy = (creative: AdCreative) => {
    const text = `${creative.title}\n\n${creative.content}\n${creative.hashtags.join(' ')}`;
    navigator.clipboard.writeText(text)
      .then(() => alert('已复制到剪贴板！'))
      .catch(err => console.error('复制失败:', err));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* 导航栏 */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <div className="text-2xl font-bold text-primary-600">AI广告创意生成器</div>
              <div className="ml-4 text-sm text-gray-500">国内电商版</div>
            </div>
            <div className="text-sm text-gray-600">
              基于AI技术，一键生成多平台广告创意
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* 左侧：平台选择和产品表单 */}
          <div className="lg:col-span-2 space-y-8">
            {/* 平台选择器 */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-4">选择平台</h2>
              <PlatformSelector 
                selectedPlatforms={selectedPlatforms}
                onChange={handlePlatformChange}
              />
            </div>

            {/* 产品信息表单 */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-4">产品信息</h2>
              <ProductForm 
                productInfo={productInfo}
                onChange={handleProductInfoChange}
              />
            </div>

            {/* 生成按钮 */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <button
                onClick={handleGenerate}
                disabled={isGenerating}
                className={`w-full py-3 px-4 rounded-lg font-medium text-white transition-colors ${
                  isGenerating 
                    ? 'bg-gray-400 cursor-not-allowed' 
                    : 'bg-primary-600 hover:bg-primary-700'
                }`}
              >
                {isGenerating ? (
                  <div className="flex items-center justify-center">
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                    正在生成创意...
                  </div>
                ) : '生成广告创意'}
              </button>
              <p className="text-sm text-gray-500 mt-2 text-center">
                基于您输入的产品信息，AI将为您生成适合所选平台的广告创意
              </p>
            </div>
          </div>

          {/* 右侧：预览面板 */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-lg p-6 sticky top-8">
              <h2 className="text-xl font-semibold text-gray-800 mb-4">创意预览</h2>
              <PreviewPanel 
                creatives={generatedCreatives}
                onCopy={handleCopy}
                isLoading={isGenerating}
              />
              
              {generatedCreatives.length > 0 && (
                <div className="mt-6 p-4 bg-green-50 rounded-lg border border-green-200">
                  <h3 className="font-medium text-green-800 mb-2">使用提示</h3>
                  <ul className="text-sm text-green-700 space-y-1">
                    <li>• 点击"复制"按钮将创意文案复制到剪贴板</li>
                    <li>• 可根据不同平台特点微调文案</li>
                    <li>• 建议搭配产品图片使用效果更佳</li>
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      {/* 页脚 */}
      <footer className="bg-white border-t border-gray-200 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="text-center text-gray-500 text-sm">
            <p>AI广告创意生成器 © 2024 - 专注于国内电商平台广告创意生成</p>
            <p className="mt-1">技术支持：React + Tailwind CSS + 国内AI API</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;