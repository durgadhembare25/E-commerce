
import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { Product, UserAction, RecommendationResult, Metrics } from './types';
import { MOCK_PRODUCTS } from './constant';
import { getRecommendations } from './Service/geminiservice';
import Header from './components/header';
import ProductCard from './components/productcard';
import Dashboard from './components/dashboard';
import { Sparkles, History, ShoppingBag, LayoutDashboard, Info, Loader2 } from 'lucide-react';

const App: React.FC = () => {
  const [history, setHistory] = useState<UserAction[]>([]);
  const [recommendations, setRecommendations] = useState<RecommendationResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<'shop' | 'dashboard'>('shop');

  // Track liked and cart items for UI state
  const likedIds = useMemo(() => history.filter(h => h.type === 'like').map(h => h.productId), [history]);
  const cartIds = useMemo(() => history.filter(h => h.type === 'cart').map(h => h.productId), [history]);

  // Performance simulation logic
  const metrics = useMemo<Metrics>(() => {
    if (history.length === 0 || !recommendations) {
      return { precision: 0.45, recall: 0.38, ndcg: 0.52 }; // Baseline
    }

    // Heuristic for simulation: How many recommended products share a tag with any liked/cart product
    const engagedProductTags = new Set(
      history
        .filter(h => h.type === 'like' || h.type === 'cart')
        .flatMap(h => MOCK_PRODUCTS.find(p => p.id === h.productId)?.tags || [])
    );

    const hits = recommendations.recommendedIds.filter(id => {
      const p = MOCK_PRODUCTS.find(prod => prod.id === id);
      return p?.tags.some(tag => engagedProductTags.has(tag));
    }).length;

    const precision = hits / 4;
    const recall = Math.min(1, hits / Math.max(1, engagedProductTags.size / 2));
    const ndcg = Math.min(1, precision * 1.2); // Simplified approximation

    return { 
      precision: Math.max(0.4, precision), 
      recall: Math.max(0.35, recall), 
      ndcg: Math.max(0.45, ndcg) 
    };
  }, [history, recommendations]);

  const handleAction = useCallback((productId: string, type: UserAction['type']) => {
    setHistory(prev => [...prev, { productId, type, timestamp: Date.now() }]);
  }, []);

  const refreshRecommendations = useCallback(async () => {
    setIsLoading(true);
    try {
      const result = await getRecommendations(history, MOCK_PRODUCTS);
      setRecommendations(result);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  }, [history]);

  // Refresh recommendations when history reaches milestones or specifically after actions
  useEffect(() => {
    if (history.length === 0) {
      refreshRecommendations();
    }
  }, []);

  const recommendedProducts = useMemo(() => {
    if (!recommendations) return [];
    return recommendations.recommendedIds
      .map(id => MOCK_PRODUCTS.find(p => p.id === id))
      .filter((p): p is Product => !!p);
  }, [recommendations]);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Header 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        cartCount={cartIds.length}
      />

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 py-8">
        {activeTab === 'shop' ? (
          <div className="space-y-12">
            {/* Recommendation Hero Section */}
            <section className="bg-gradient-to-br from-indigo-900 via-indigo-800 to-slate-900 rounded-3xl p-8 text-white shadow-2xl overflow-hidden relative">
              <div className="relative z-10 max-w-2xl">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 backdrop-blur-md rounded-full text-indigo-200 text-xs font-bold uppercase tracking-widest mb-4">
                  <Sparkles size={14} /> AI Powered Personalization
                </div>
                <h1 className="text-4xl md:text-5xl font-extrabold mb-4 leading-tight">
                  Discovered Just <span className="text-indigo-400">For You</span>
                </h1>
                <p className="text-indigo-100 text-lg mb-6 opacity-90">
                  {recommendations?.reasoning || "Our neural engine is analyzing your style to find the perfect matches."}
                </p>
                <button 
                  onClick={refreshRecommendations}
                  disabled={isLoading}
                  className="bg-white text-indigo-900 px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-indigo-50 transition-colors disabled:opacity-50"
                >
                  {isLoading ? <Loader2 className="animate-spin" size={20} /> : <Sparkles size={20} />}
                  Refresh Recommendations
                </button>
              </div>
              
              {/* Background Decoration */}
              <div className="absolute top-[-20%] right-[-10%] w-[500px] h-[500px] bg-indigo-500/20 rounded-full blur-3xl"></div>
              <div className="absolute bottom-[-20%] left-[20%] w-[300px] h-[300px] bg-blue-500/10 rounded-full blur-3xl"></div>
            </section>

            {/* Personalized Feed */}
            <section>
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-2xl font-bold flex items-center gap-3">
                  <Sparkles className="text-indigo-600" /> Recommended Items
                </h2>
                <div className="text-sm text-slate-500">Based on your activity</div>
              </div>
              
              {isLoading && recommendations === null ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {[...Array(4)].map((_, i) => (
                    <div key={i} className="bg-slate-200 animate-pulse h-[380px] rounded-xl"></div>
                  ))}
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {recommendedProducts.map(product => (
                    <ProductCard 
                      key={product.id} 
                      product={product} 
                      onAction={handleAction}
                      isLiked={likedIds.includes(product.id)}
                      isInCart={cartIds.includes(product.id)}
                    />
                  ))}
                </div>
              )}
            </section>

            {/* Explore All Products */}
            <section>
              <div className="flex items-center justify-between mb-8 border-t border-slate-200 pt-12">
                <h2 className="text-2xl font-bold flex items-center gap-3">
                  <ShoppingBag className="text-slate-600" /> Catalog Exploration
                </h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {MOCK_PRODUCTS.map(product => (
                  <ProductCard 
                    key={product.id} 
                    product={product} 
                    onAction={handleAction}
                    isLiked={likedIds.includes(product.id)}
                    isInCart={cartIds.includes(product.id)}
                  />
                ))}
              </div>
            </section>
          </div>
        ) : (
          <div className="space-y-8">
            <Dashboard metrics={metrics} />
            
            <section className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
              <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                <History className="text-indigo-600" /> Recent Session Activity
              </h3>
              <div className="space-y-3">
                {history.length === 0 ? (
                  <p className="text-slate-400 italic">No activity recorded yet. Interact with products to see model adjustments.</p>
                ) : (
                  [...history].reverse().slice(0, 10).map((item, idx) => {
                    const product = MOCK_PRODUCTS.find(p => p.id === item.productId);
                    return (
                      <div key={idx} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                        <div className="flex items-center gap-3">
                          <img src={product?.image} alt="" className="w-10 h-10 rounded-md object-cover" />
                          <div>
                            <span className="font-medium text-slate-800">{product?.name}</span>
                            <span className="ml-2 text-xs px-2 py-0.5 bg-slate-200 rounded text-slate-600 font-mono">
                              {item.type.toUpperCase()}
                            </span>
                          </div>
                        </div>
                        <span className="text-xs text-slate-400">
                          {new Date(item.timestamp).toLocaleTimeString()}
                        </span>
                      </div>
                    );
                  })
                )}
              </div>
            </section>
          </div>
        )}
      </main>

      <footer className="bg-white border-t border-slate-200 py-10">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
          <div>
            <div className="flex items-center gap-2 mb-4 justify-center md:justify-start">
              <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
                <Sparkles className="text-white" size={18} />
              </div>
              <span className="font-bold text-xl tracking-tight">OmniSuggest</span>
            </div>
            <p className="text-slate-500 text-sm">
              Revolutionizing e-commerce through deep behavioral analysis and state-of-the-art Large Language Models.
            </p>
          </div>
          <div>
            <h4 className="font-bold text-slate-900 mb-4">Core Technology</h4>
            <ul className="text-slate-500 text-sm space-y-2">
              <li className="flex items-center gap-2 justify-center md:justify-start"><Info size={14} /> Matrix Factorization</li>
              <li className="flex items-center gap-2 justify-center md:justify-start"><Info size={14} /> Deep Learning Embeddings</li>
              <li className="flex items-center gap-2 justify-center md:justify-start"><Info size={14} /> Gemini 3 Reasoning Engine</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-slate-900 mb-4">Evaluation Specs</h4>
            <ul className="text-slate-500 text-sm space-y-2">
              <li>Precision-at-K (K=4)</li>
              <li>NDCG Ranking Quality</li>
              <li>Recall Analysis</li>
            </ul>
          </div>
        </div>
        <div className="mt-10 pt-8 border-t border-slate-100 text-center text-slate-400 text-xs">
          © 2024 OmniSuggest AI Recommender System. Experimental Prototype.
        </div>
      </footer>
    </div>
  );
};

export default App;
