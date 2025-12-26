'use client';

import { useState } from 'react';
import { Sparkles, RefreshCw, Brain, Zap } from 'lucide-react';

interface FinancialItem {
  account_nm: string;
  thstrm_amount: string;
  frmtrm_amount: string;
  bfefrmtrm_amount: string;
  thstrm_dt: string;
  frmtrm_dt: string;
  bfefrmtrm_dt?: string;
  fs_div: string;
  sj_div: string;
}

interface AIAnalysisProps {
  financialData: FinancialItem[];
  corpName: string;
  year: number;
}

export default function AIAnalysis({ financialData, corpName, year }: AIAnalysisProps) {
  const [analysis, setAnalysis] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [aiModel, setAiModel] = useState<'openai' | 'gemini'>('openai');

  const fetchAnalysis = async () => {
    setIsLoading(true);
    setError('');
    setAnalysis('');

    try {
      // 주요 재무 지표만 전송
      const keyMetrics = financialData.filter(item =>
        ['자산총계', '부채총계', '자본총계', '매출액', '영업이익', '당기순이익(손실)', 
         '유동자산', '비유동자산', '유동부채', '비유동부채'].includes(item.account_nm)
      );

      const apiEndpoint = aiModel === 'openai' ? '/api/ai-analysis-openai' : '/api/ai-analysis';
      
      const response = await fetch(apiEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          financialData: keyMetrics,
          corpName,
          year,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'AI 분석 실패');
      }

      setAnalysis(data.analysis);
    } catch (err) {
      console.error('AI 분석 오류:', err);
      setError(err instanceof Error ? err.message : 'AI 분석 중 오류가 발생했습니다.');
    } finally {
      setIsLoading(false);
    }
  };

  const formatAnalysis = (text: string) => {
    // 마크다운 형식의 텍스트를 HTML로 간단하게 변환
    return text
      .split('\n')
      .map((line, index) => {
        // 헤딩
        if (line.startsWith('###')) {
          return <h4 key={index} className="text-lg font-semibold text-gray-800 mt-4 mb-2">{line.replace(/###/g, '').trim()}</h4>;
        }
        if (line.startsWith('##')) {
          return <h3 key={index} className="text-xl font-bold text-gray-900 mt-6 mb-3">{line.replace(/##/g, '').trim()}</h3>;
        }
        if (line.startsWith('#')) {
          return <h2 key={index} className="text-2xl font-bold text-gray-900 mt-6 mb-4">{line.replace(/#/g, '').trim()}</h2>;
        }
        
        // 볼드
        if (line.includes('**')) {
          const parts = line.split('**');
          return (
            <p key={index} className="mb-2 text-gray-700">
              {parts.map((part, i) => 
                i % 2 === 1 ? <strong key={i} className="font-semibold text-gray-900">{part}</strong> : part
              )}
            </p>
          );
        }

        // 리스트
        if (line.trim().startsWith('-') || line.trim().startsWith('*')) {
          return (
            <li key={index} className="ml-6 mb-1 text-gray-700 list-disc">
              {line.replace(/^[-*]\s*/, '')}
            </li>
          );
        }

        // 숫자 리스트
        if (line.trim().match(/^\d+\./)) {
          return (
            <li key={index} className="ml-6 mb-1 text-gray-700 list-decimal">
              {line.replace(/^\d+\.\s*/, '')}
            </li>
          );
        }

        // 일반 텍스트
        if (line.trim()) {
          return <p key={index} className="mb-2 text-gray-700">{line}</p>;
        }

        return <br key={index} />;
      });
  };

  return (
    <div className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-lg shadow-md p-6">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-4 gap-4">
        <div className="flex items-center gap-2">
          <Sparkles className="w-6 h-6 text-purple-600" />
          <h3 className="text-xl font-bold text-gray-900">AI 재무 분석</h3>
        </div>
        
        <div className="flex items-center gap-3 flex-wrap">
          {/* AI 모델 선택 */}
          <div className="flex bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
            <button
              onClick={() => setAiModel('openai')}
              disabled={isLoading}
              className={`flex items-center gap-2 px-4 py-2 transition-colors ${
                aiModel === 'openai'
                  ? 'bg-green-600 text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-50'
              } disabled:opacity-50 disabled:cursor-not-allowed`}
            >
              <Zap className="w-4 h-4" />
              <span className="text-sm font-medium">GPT-4o-mini</span>
            </button>
            <button
              onClick={() => setAiModel('gemini')}
              disabled={isLoading}
              className={`flex items-center gap-2 px-4 py-2 transition-colors ${
                aiModel === 'gemini'
                  ? 'bg-purple-600 text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-50'
              } disabled:opacity-50 disabled:cursor-not-allowed`}
            >
              <Brain className="w-4 h-4" />
              <span className="text-sm font-medium">Gemini 2.0</span>
            </button>
          </div>

          <button
            onClick={fetchAnalysis}
            disabled={isLoading}
            className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {isLoading ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" />
                분석 중...
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                AI 분석 시작
              </>
            )}
          </button>
        </div>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4">
          <p className="text-red-600">⚠️ {error}</p>
        </div>
      )}

      {!analysis && !isLoading && !error && (
        <div className="text-center py-8 text-gray-500">
          <Sparkles className="w-12 h-12 mx-auto mb-3 text-purple-400" />
          <p className="mb-2">AI가 재무 데이터를 쉽게 분석해드립니다.</p>
          <p className="text-sm">AI 모델을 선택하고 "AI 분석 시작" 버튼을 클릭해주세요.</p>
          <div className="mt-4 text-xs text-gray-400">
            <p>💡 GPT-4o-mini: 빠르고 효율적인 분석</p>
            <p>💡 Gemini 2.0: 구글의 최신 AI 모델</p>
          </div>
        </div>
      )}

      {isLoading && (
        <div className="text-center py-8">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto mb-3"></div>
          <p className="text-gray-600">AI가 재무 데이터를 분석하고 있습니다...</p>
          <p className="text-sm text-gray-500 mt-2">잠시만 기다려주세요 (약 10-20초)</p>
        </div>
      )}

      {analysis && (
        <div className="bg-white rounded-lg p-6 prose prose-sm max-w-none">
          {formatAnalysis(analysis)}
        </div>
      )}
    </div>
  );
}

