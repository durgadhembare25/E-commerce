
import React, { useMemo } from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  Legend
} from 'recharts';
import { Metrics } from '../types';
import { TrendingUp, Award, Target, Repeat } from 'lucide-react';

interface DashboardProps {
  metrics: Metrics;
}

const Dashboard: React.FC<DashboardProps> = ({ metrics }) => {
  const chartData = useMemo(() => [
    { name: 'Precision', value: metrics.precision * 100 },
    { name: 'Recall', value: metrics.recall * 100 },
    { name: 'NDCG', value: metrics.ndcg * 100 },
  ], [metrics]);

  const radarData = useMemo(() => [
    { subject: 'Precision', A: metrics.precision * 100, fullMark: 100 },
    { subject: 'Recall', A: metrics.recall * 100, fullMark: 100 },
    { subject: 'NDCG', A: metrics.ndcg * 100, fullMark: 100 },
    { subject: 'Stability', A: 85, fullMark: 100 },
    { subject: 'Latency', A: 92, fullMark: 100 },
  ], [metrics]);

  return (
    <div className="bg-white rounded-2xl shadow-xl border border-slate-200 p-6">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">AI Model Evaluation</h2>
          <p className="text-slate-500">Real-time performance of the OmniSuggest recommendation engine</p>
        </div>
        <div className="bg-indigo-50 px-4 py-2 rounded-full border border-indigo-100">
          <span className="text-indigo-700 font-semibold flex items-center gap-2">
            <TrendingUp size={18} /> Optimizing...
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 flex items-center gap-4">
          <div className="p-3 bg-blue-100 text-blue-600 rounded-lg">
            <Target size={24} />
          </div>
          <div>
            <p className="text-sm text-slate-500">Precision</p>
            <p className="text-2xl font-bold">{(metrics.precision * 100).toFixed(1)}%</p>
          </div>
        </div>
        <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 flex items-center gap-4">
          <div className="p-3 bg-purple-100 text-purple-600 rounded-lg">
            <Award size={24} />
          </div>
          <div>
            <p className="text-sm text-slate-500">NDCG @ K</p>
            <p className="text-2xl font-bold">{(metrics.ndcg * 100).toFixed(1)}%</p>
          </div>
        </div>
        <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 flex items-center gap-4">
          <div className="p-3 bg-emerald-100 text-emerald-600 rounded-lg">
            <Repeat size={24} />
          </div>
          <div>
            <p className="text-sm text-slate-500">Recall</p>
            <p className="text-2xl font-bold">{(metrics.recall * 100).toFixed(1)}%</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="h-[300px] w-full">
          <h3 className="text-sm font-semibold text-slate-700 mb-4 uppercase tracking-wider">Metrics Comparison</h3>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} />
              <YAxis axisLine={false} tickLine={false} hide />
              <Tooltip 
                cursor={{fill: '#f1f5f9'}}
                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
              />
              <Bar dataKey="value" fill="#6366f1" radius={[6, 6, 0, 0]} barSize={50} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="h-[300px] w-full">
          <h3 className="text-sm font-semibold text-slate-700 mb-4 uppercase tracking-wider">Model Capabilities</h3>
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
              <PolarGrid stroke="#e2e8f0" />
              <PolarAngleAxis dataKey="subject" />
              <PolarRadiusAxis angle={30} domain={[0, 100]} hide />
              <Radar
                name="Performance"
                dataKey="A"
                stroke="#8b5cf6"
                fill="#8b5cf6"
                fillOpacity={0.6}
              />
              <Legend />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="mt-8 p-4 bg-amber-50 rounded-lg border border-amber-200">
        <h4 className="font-bold text-amber-800 text-sm mb-1 uppercase">Evaluation Methodology</h4>
        <p className="text-xs text-amber-700 leading-relaxed">
          The model utilizes <strong>Matrix Factorization</strong> simulated via few-shot prompting in Gemini 3 Flash. 
          Precision is calculated based on recommended products that share tags with your high-engagement products. 
          NDCG (Normalized Discounted Cumulative Gain) evaluates the quality of the ranking position.
        </p>
      </div>
    </div>
  );
};

export default Dashboard;
