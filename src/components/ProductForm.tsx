import React from 'react';
import { ProductInfo } from '../types';

interface ProductFormProps {
  productInfo: ProductInfo;
  onChange: (info: ProductInfo) => void;
}

const ProductForm: React.FC<ProductFormProps> = ({ productInfo, onChange }) => {
  const handleChange = (field: keyof ProductInfo, value: string) => {
    onChange({
      ...productInfo,
      [field]: value
    });
  };

  const exampleProduct: ProductInfo = {
    name: '智能保温杯',
    category: '家居用品',
    price: '199元',
    features: '24小时保温，智能温度显示，手机APP控制，轻便便携',
    targetAudience: '上班族、学生、户外爱好者',
    sellingPoints: '高科技设计，性价比高，送礼佳品'
  };

  const loadExample = () => {
    onChange(exampleProduct);
  };

  const clearForm = () => {
    onChange({
      name: '',
      category: '',
      price: '',
      features: '',
      targetAudience: '',
      sellingPoints: ''
    });
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h3 className="text-lg font-medium text-gray-700">填写产品信息</h3>
          <p className="text-sm text-gray-500">越详细的信息，AI生成的创意越精准</p>
        </div>
        <div className="flex space-x-2">
          <button
            onClick={loadExample}
            className="px-3 py-1 text-sm bg-primary-50 text-primary-700 rounded-md hover:bg-primary-100 transition-colors"
          >
            加载示例
          </button>
          <button
            onClick={clearForm}
            className="px-3 py-1 text-sm bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200 transition-colors"
          >
            清空表单
          </button>
        </div>
      </div>

      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* 产品名称 */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              产品名称 <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={productInfo.name}
              onChange={(e) => handleChange('name', e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors"
              placeholder="例如：智能保温杯"
              required
            />
            <p className="mt-1 text-xs text-gray-500">简洁明了的产品名称</p>
          </div>

          {/* 产品类别 */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              产品类别 <span className="text-red-500">*</span>
            </label>
            <select
              value={productInfo.category}
              onChange={(e) => handleChange('category', e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors"
              required
            >
              <option value="">请选择类别</option>
              <option value="美妆护肤">美妆护肤</option>
              <option value="服装鞋包">服装鞋包</option>
              <option value="数码家电">数码家电</option>
              <option value="家居用品">家居用品</option>
              <option value="食品饮料">食品饮料</option>
              <option value="母婴儿童">母婴儿童</option>
              <option value="运动户外">运动户外</option>
              <option value="图书文具">图书文具</option>
              <option value="其他">其他</option>
            </select>
            <p className="mt-1 text-xs text-gray-500">选择最接近的产品类别</p>
          </div>
        </div>

        {/* 价格 */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            价格
          </label>
          <input
            type="text"
            value={productInfo.price}
            onChange={(e) => handleChange('price', e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors"
            placeholder="例如：199元、¥299-399"
          />
          <p className="mt-1 text-xs text-gray-500">填写价格范围或具体价格</p>
        </div>

        {/* 产品特点 */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            产品特点
          </label>
          <textarea
            value={productInfo.features}
            onChange={(e) => handleChange('features', e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors"
            rows={3}
            placeholder="描述产品的核心功能和特点，例如：24小时保温、智能温度显示、轻便便携等"
          />
          <p className="mt-1 text-xs text-gray-500">用简洁的语言描述产品的主要功能</p>
        </div>

        {/* 目标受众 */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            目标受众
          </label>
          <input
            type="text"
            value={productInfo.targetAudience}
            onChange={(e) => handleChange('targetAudience', e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors"
            placeholder="例如：上班族、学生、年轻女性、健身爱好者"
          />
          <p className="mt-1 text-xs text-gray-500">描述产品的主要使用人群</p>
        </div>

        {/* 卖点 */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            核心卖点
          </label>
          <textarea
            value={productInfo.sellingPoints}
            onChange={(e) => handleChange('sellingPoints', e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors"
            rows={2}
            placeholder="描述产品的独特优势和购买理由，例如：性价比高、设计时尚、功能创新等"
          />
          <p className="mt-1 text-xs text-gray-500">突出产品的竞争优势</p>
        </div>
      </div>

      {/* 填写提示 */}
      <div className="mt-8 p-4 bg-blue-50 rounded-lg border border-blue-200">
        <h4 className="font-medium text-blue-800 mb-2 flex items-center">
          <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
          </svg>
          填写提示
        </h4>
        <ul className="text-sm text-blue-700 space-y-1">
          <li>• <strong>产品名称和类别</strong>是必填项，AI需要这些基本信息</li>
          <li>• <strong>产品特点</strong>描述越详细，生成的创意越有针对性</li>
          <li>• <strong>目标受众</strong>帮助AI生成符合人群特点的文案</li>
          <li>• <strong>核心卖点</strong>是吸引用户购买的关键，请重点描述</li>
          <li>• 点击"加载示例"查看完整填写示例</li>
        </ul>
      </div>
    </div>
  );
};

export default ProductForm;