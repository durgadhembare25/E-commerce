
export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  description: string;
  image: string;
  tags: string[];
}

export interface UserAction {
  productId: string;
  type: 'view' | 'like' | 'cart';
  timestamp: number;
}

export interface RecommendationResult {
  recommendedIds: string[];
  reasoning: string;
}

export interface Metrics {
  precision: number;
  recall: number;
  ndcg: number;
}
