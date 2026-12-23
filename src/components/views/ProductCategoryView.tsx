import React, { useState, useEffect } from 'react';
import {
  PackageCheck,
  FolderTree,
  BookMarked,
  Plus,
  Search,
  Filter,
  Sparkles,
  ExternalLink,
  Tag,
  Edit3,
  Trash2,
  CheckCircle,
  Eye,
  Link2,
  ArrowRight,
} from 'lucide-react';
import { MOCK_PRODUCTS, MOCK_CATEGORIES } from '../../data/mockData';
import { ProductItem, CategoryItem, MenuItemId } from '../../types';

interface ProductCategoryViewProps {
  currentSubMenu?: MenuItemId;
  onNavigateToSparring?: (productName: string) => void;
}

export const ProductCategoryView: React.FC<ProductCategoryViewProps> = ({
  currentSubMenu,
  onNavigateToSparring,
}) => {
  // Sync tab with subMenu
  const [activeTab, setActiveTab] = useState<'categories' | 'library' | 'products' | 'cross-selling'>('categories');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [showAddModal, setShowAddModal] = useState(false);
  const [products, setProducts] = useState<ProductItem[]>(MOCK_PRODUCTS);
  const [categories, setCategories] = useState<CategoryItem[]>(MOCK_CATEGORIES);

  const [crossSellRules, setCrossSellRules] = useState([
    {
      id: 'cs-1',
      mainProduct: '黑钻极光焕白双效精华液',
      linkedProduct: '臻金蕴能紧致赋活面霜',
      scenario: '抗老焕亮双效叠加（早C晚A/日夜修护）',
      script: '“精华负责深层打底提亮，面霜把营养和水分锁在肌底，两瓶叠涂吸收快还不搓泥。”',
      liftRate: '+38.5%',
      enabled: true,
    },
    {
      id: 'cs-2',
      mainProduct: '轻透凝时哑光持妆粉底液',
      linkedProduct: '高定丝绒雾面显白唇膏 #999',
      scenario: '通勤约会全妆氛围搭配',
      script: '“底妆选好微光绒雾感后，配一支显白正红丝绒唇膏，整个气色立刻提起来。”',
      liftRate: '+26.2%',
      enabled: true,
    },
    {
      id: 'cs-3',
      mainProduct: '雪绒花舒缓修护特护霜',
      linkedProduct: '黑钻极光焕白双效精华液',
      scenario: '敏感肌换季维稳与温和提亮连带',
      script: '“换季先用特护霜把皮肤屏障稳住，再局部点涂精华，敏感期也能温和透亮。”',
      liftRate: '+21.8%',
      enabled: true,
    },
  ]);

  // New product form state
  const [newProdName, setNewProdName] = useState('');
  const [newProdCat, setNewProdCat] = useState('面霜/乳液');
  const [newProdPrice, setNewProdPrice] = useState(1280);
  const [newProdSpec, setNewProdSpec] = useState('50ml');

  useEffect(() => {
    if (currentSubMenu === 'product-category/cross-selling') {
      setActiveTab('cross-selling');
    } else if (currentSubMenu === 'product-category/products') {
      setActiveTab('products');
    } else if (currentSubMenu === 'product-category/library') {
      setActiveTab('library');
    } else if (currentSubMenu === 'product-category/categories' || currentSubMenu === 'product-category') {
      setActiveTab('categories');
    }
  }, [currentSubMenu]);

  const filteredProducts = products.filter((p) => {
    const matchSearch =
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.code.toLowerCase().includes(searchQuery.toLowerCase());
    const matchCat = selectedCategory === 'all' || p.category === selectedCategory;
    return matchSearch && matchCat;
  });

  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProdName.trim()) return;
    const newProd: ProductItem = {
      id: `prod-${Date.now()}`,
      code: `SKU-${Math.floor(10000 + Math.random() * 90000)}`,
      name: newProdName,
      category: newProdCat,
      price: Number(newProdPrice),
      spec: newProdSpec,
      status: 'active',
      scriptCount: 2,
      courseCount: 1,
      updatedAt: new Date().toISOString().split('T')[0],
    };
    setProducts([newProd, ...products]);
    setShowAddModal(false);
    setNewProdName('');
  };

  return (
    <div className="space-y-5 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-[11px] font-mono tracking-widest text-slate-400 uppercase block font-semibold">
            CATALOG MANAGEMENT
          </span>
          <h1 className="text-xl font-bold text-slate-900 tracking-tight mt-0.5">
            产品和类目
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            统一维护美妆奢品档案、类目层级树与AI陪练知识库关联映射
          </p>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="inline-flex items-center gap-2 px-3.5 py-2 bg-[#b84734] hover:bg-[#a13b2a] text-white text-xs font-semibold rounded-lg shadow-sm transition-colors cursor-pointer self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          新增产品档案
        </button>
      </div>

      {/* 4 Sub-tabs explicitly corresponding to dropdown */}
      <div className="flex items-center gap-2 border-b border-slate-200 overflow-x-auto no-scrollbar">
        <button
          onClick={() => setActiveTab('categories')}
          className={`flex items-center gap-2 px-4 py-2.5 text-xs font-bold transition-all relative border-b-2 -mb-px shrink-0 ${
            activeTab === 'categories'
              ? 'text-rose-600 border-rose-600 bg-white rounded-t-lg'
              : 'text-slate-500 border-transparent hover:text-slate-800'
          }`}
        >
          <FolderTree className="w-4 h-4" />
          类目管理
          <span className="text-[10px] px-1.5 py-0.2 bg-slate-100 rounded text-slate-600 font-mono">
            {categories.length}
          </span>
        </button>

        <button
          onClick={() => setActiveTab('library')}
          className={`flex items-center gap-2 px-4 py-2.5 text-xs font-bold transition-all relative border-b-2 -mb-px shrink-0 ${
            activeTab === 'library'
              ? 'text-rose-600 border-rose-600 bg-white rounded-t-lg'
              : 'text-slate-500 border-transparent hover:text-slate-800'
          }`}
        >
          <BookMarked className="w-4 h-4" />
          产品库 (陪练知识图谱)
        </button>

        <button
          onClick={() => setActiveTab('products')}
          className={`flex items-center gap-2 px-4 py-2.5 text-xs font-bold transition-all relative border-b-2 -mb-px shrink-0 ${
            activeTab === 'products'
              ? 'text-rose-600 border-rose-600 bg-white rounded-t-lg'
              : 'text-slate-500 border-transparent hover:text-slate-800'
          }`}
        >
          <PackageCheck className="w-4 h-4" />
          产品管理
          <span className="text-[10px] px-1.5 py-0.2 bg-slate-100 rounded text-slate-600 font-mono">
            {products.length}
          </span>
        </button>

        <button
          onClick={() => setActiveTab('cross-selling')}
          className={`flex items-center gap-2 px-4 py-2.5 text-xs font-bold transition-all relative border-b-2 -mb-px shrink-0 ${
            activeTab === 'cross-selling'
              ? 'text-rose-600 border-rose-600 bg-white rounded-t-lg'
              : 'text-slate-500 border-transparent hover:text-slate-800'
          }`}
        >
          <Link2 className="w-4 h-4" />
          连带销售
          <span className="text-[10px] px-1.5 py-0.2 bg-slate-100 rounded text-slate-600 font-mono">
            {crossSellRules.length}
          </span>
        </button>
      </div>

      {/* Tab 1: 产品管理 */}
      {activeTab === 'products' && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4 shadow-2xs">
          <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2 flex-1 max-w-md">
              <div className="relative w-full">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="搜索产品名称、SKU编号..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs focus:outline-none focus:border-rose-500"
                />
              </div>
            </div>

            <div className="flex items-center gap-2">
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-slate-700 text-xs focus:outline-none cursor-pointer"
              >
                <option value="all">全品类</option>
                <option value="面霜/乳液">面霜/乳液</option>
                <option value="精华类">精华类</option>
                <option value="底妆/粉底">底妆/粉底</option>
                <option value="彩妆/唇膏">彩妆/唇膏</option>
                <option value="香氛/香水">香氛/香水</option>
              </select>
            </div>
          </div>

          <div className="overflow-x-auto border border-slate-200 rounded-lg">
            <table className="w-full text-xs text-left">
              <thead className="bg-slate-50 text-slate-500 font-semibold border-b border-slate-200">
                <tr>
                  <th className="py-3 px-4">SKU / 编号</th>
                  <th className="py-3 px-4">产品全称</th>
                  <th className="py-3 px-4">类目</th>
                  <th className="py-3 px-4 text-right">专柜售价</th>
                  <th className="py-3 px-4">规格</th>
                  <th className="py-3 px-4 text-center">关联对练话术</th>
                  <th className="py-3 px-4 text-center">关联课件</th>
                  <th className="py-3 px-4 text-center">状态</th>
                  <th className="py-3 px-4 text-center">操作</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredProducts.map((prod) => (
                  <tr key={prod.id} className="hover:bg-slate-50 transition-colors">
                    <td className="py-3 px-4 font-mono font-medium text-slate-500">
                      {prod.code}
                    </td>
                    <td className="py-3 px-4 font-semibold text-slate-800">
                      {prod.name}
                    </td>
                    <td className="py-3 px-4 text-slate-600">
                      <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-600 font-medium">
                        {prod.category}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right font-bold text-slate-900">
                      ¥{prod.price.toLocaleString()}
                    </td>
                    <td className="py-3 px-4 text-slate-500">{prod.spec}</td>
                    <td className="py-3 px-4 text-center">
                      <span className="font-semibold text-orange-600 bg-orange-50 px-2 py-0.5 rounded">
                        {prod.scriptCount} 条
                      </span>
                    </td>
                    <td className="py-3 px-4 text-center">
                      <span className="text-slate-600">{prod.courseCount} 门</span>
                    </td>
                    <td className="py-3 px-4 text-center">
                      <span className="px-2 py-0.5 rounded text-[10px] font-medium bg-emerald-50 text-emerald-700">
                        正常在售
                      </span>
                    </td>
                    <td className="py-3 px-4 text-center">
                      <div className="flex items-center justify-center gap-2">
                        <button
                          onClick={() => onNavigateToSparring && onNavigateToSparring(prod.name)}
                          className="text-rose-600 hover:text-rose-700 font-medium"
                          title="配置AI对练"
                        >
                          对练配置
                        </button>
                        <span className="text-slate-300">|</span>
                        <button className="text-slate-500 hover:text-slate-800">
                          编辑
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab 2: 连带销售 */}
      {activeTab === 'cross-selling' && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4 shadow-2xs">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div>
              <h3 className="text-sm font-bold text-slate-800">SKU 黄金连带组合与话术规则</h3>
              <p className="text-xs text-slate-500 mt-0.5">
                配置主推商品的推荐连带组合，自动同步至BA移动端与AI对练评分加分项
              </p>
            </div>
            <button
              onClick={() =>
                setCrossSellRules((prev) => [
                  {
                    id: `cs-${Date.now()}`,
                    mainProduct: '臻金蕴能紧致赋活面霜',
                    linkedProduct: '蔚蓝之境沙龙香氛喷雾',
                    scenario: 'VIP礼赠高客单组合推荐',
                    script: '“这套面霜自用修护，再配一瓶沙龙香氛礼盒装，专柜可享双倍积分礼遇。”',
                    liftRate: '+31.0%',
                    enabled: true,
                  },
                  ...prev,
                ])
              }
              className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-lg transition-colors"
            >
              + 新增连带规则
            </button>
          </div>

          <div className="space-y-3">
            {crossSellRules.map((rule) => (
              <div
                key={rule.id}
                className="p-4 rounded-xl border border-slate-200 hover:border-slate-300 bg-slate-50/50 space-y-2.5 transition-all text-xs"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2 font-bold text-slate-800">
                    <span className="px-2.5 py-1 rounded bg-white border border-slate-200">
                      {rule.mainProduct}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 text-rose-500" />
                    <span className="px-2.5 py-1 rounded bg-rose-50 border border-rose-200 text-rose-700">
                      {rule.linkedProduct}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 font-semibold">
                      客单提升 {rule.liftRate}
                    </span>
                    <button
                      onClick={() =>
                        setCrossSellRules((prev) =>
                          prev.map((r) => (r.id === rule.id ? { ...r, enabled: !r.enabled } : r))
                        )
                      }
                      className={`px-2 py-0.5 rounded font-medium cursor-pointer ${
                        rule.enabled
                          ? 'bg-slate-900 text-white'
                          : 'bg-slate-200 text-slate-500'
                      }`}
                    >
                      {rule.enabled ? '已启用' : '已停用'}
                    </button>
                  </div>
                </div>

                <div className="text-slate-600">
                  <span className="font-medium text-slate-700">适用场景：</span>
                  {rule.scenario}
                </div>
                <div className="p-2.5 rounded-lg bg-white border border-slate-100 text-slate-700">
                  <span className="font-semibold text-orange-600">推荐连带话术：</span>
                  {rule.script}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 3: 类目管理 */}
      {activeTab === 'categories' && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4 shadow-2xs">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div>
              <h3 className="text-sm font-bold text-slate-800">商品类目树与培训知识结构</h3>
              <p className="text-xs text-slate-500 mt-0.5">
                用于对练脚本知识召回、试卷考核抽题与BA商品画像归类
              </p>
            </div>
            <button className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-lg transition-colors">
              + 新建一级类目
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {categories.map((cat) => (
              <div
                key={cat.id}
                className="p-4 rounded-xl border border-slate-200 hover:border-slate-300 bg-slate-50/50 space-y-2.5 transition-all"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-rose-500" />
                    <h4 className="font-bold text-slate-800 text-sm">{cat.name}</h4>
                    {cat.parentName && (
                      <span className="text-[10px] text-slate-400 bg-slate-200 px-1.5 py-0.5 rounded">
                        所属：{cat.parentName}
                      </span>
                    )}
                  </div>
                  <span className="text-[11px] font-mono text-slate-400">{cat.code}</span>
                </div>

                <p className="text-xs text-slate-600">{cat.description}</p>

                <div className="pt-2 border-t border-slate-200/60 flex items-center justify-between text-xs text-slate-500">
                  <span>包含产品：<strong className="text-slate-800">{cat.productCount}</strong> 件</span>
                  <div className="flex items-center gap-2">
                    <button className="text-rose-600 hover:underline">编辑类目</button>
                    <button className="text-slate-400 hover:text-slate-700">添加子类</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 3: 产品库 */}
      {activeTab === 'library' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {products.map((p) => (
            <div
              key={p.id}
              className="bg-white rounded-xl border border-slate-200 p-5 space-y-3 hover:shadow-md transition-shadow relative overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-100 text-slate-600">
                    {p.code}
                  </span>
                  <span className="text-xs font-bold text-rose-600">
                    ¥{p.price}
                  </span>
                </div>

                <h3 className="font-bold text-slate-800 text-sm mt-2">{p.name}</h3>
                <p className="text-xs text-slate-500 mt-1">规格: {p.spec} · 类目: {p.category}</p>

                {/* Core knowledge tags */}
                <div className="mt-3 pt-3 border-t border-slate-100 space-y-1.5 text-xs">
                  <div className="flex items-center gap-1.5 text-slate-700">
                    <Sparkles className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                    <span>核心卖点: 专研细胞修护因子，紧致淡纹</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-slate-700">
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                    <span>适宜肤质: 熟龄肌、干皮屏障脆弱客群</span>
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                <span className="text-slate-400 text-[11px]">已关联 {p.scriptCount} 条金句</span>
                <button
                  onClick={() => onNavigateToSparring && onNavigateToSparring(p.name)}
                  className="px-3 py-1.5 bg-rose-50 text-rose-600 hover:bg-rose-100 rounded-md font-semibold transition-colors"
                >
                  去模拟对练 &gt;
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add Product Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-md w-full p-6 space-y-4 border border-slate-200">
            <h3 className="text-base font-bold text-slate-900">录入新产品档案</h3>

            <form onSubmit={handleAddProduct} className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-700 font-semibold mb-1">产品名称</label>
                <input
                  type="text"
                  required
                  placeholder="例如：御龄黑松露修护原液"
                  value={newProdName}
                  onChange={(e) => setNewProdName(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:border-rose-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">所属类目</label>
                  <select
                    value={newProdCat}
                    onChange={(e) => setNewProdCat(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none"
                  >
                    <option value="面霜/乳液">面霜/乳液</option>
                    <option value="精华类">精华类</option>
                    <option value="底妆/粉底">底妆/粉底</option>
                    <option value="彩妆/唇膏">彩妆/唇膏</option>
                    <option value="香氛/香水">香氛/香水</option>
                  </select>
                </div>
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">专柜价格 (元)</label>
                  <input
                    type="number"
                    value={newProdPrice}
                    onChange={(e) => setNewProdPrice(Number(e.target.value))}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-700 font-semibold mb-1">规格容量</label>
                <input
                  type="text"
                  value={newProdSpec}
                  onChange={(e) => setNewProdSpec(e.target.value)}
                  placeholder="例如: 50ml 或 3.5g"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none"
                />
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-lg font-medium"
                >
                  取消
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-[#b84734] hover:bg-[#a13b2a] text-white rounded-lg font-semibold"
                >
                  确认保存
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
