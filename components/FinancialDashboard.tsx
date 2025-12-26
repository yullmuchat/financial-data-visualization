'use client';

import { useState, useEffect } from 'react';
import { TrendingUp, TrendingDown, DollarSign, Building2, PieChart } from 'lucide-react';
import FinancialCharts from './FinancialCharts';
import AIAnalysis from './AIAnalysis';

interface FinancialDashboardProps {
  corpCode: string;
  corpName: string;
}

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

export default function FinancialDashboard({ corpCode, corpName }: FinancialDashboardProps) {
  const [year, setYear] = useState(new Date().getFullYear() - 1);
  const [reportType, setReportType] = useState('11011'); // 사업보고서
  const [financialData, setFinancialData] = useState<FinancialItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchFinancialData();
  }, [corpCode, year, reportType]);

  const fetchFinancialData = async () => {
    setIsLoading(true);
    setError('');

    try {
      const response = await fetch(
        `/api/financial-data?corpCode=${corpCode}&bsnsYear=${year}&reprtCode=${reportType}`
      );
      
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || '데이터 조회 실패');
      }

      // 연결재무제표 데이터만 필터링
      const cfsData = data.list.filter((item: FinancialItem) => item.fs_div === 'CFS');
      setFinancialData(cfsData);
    } catch (err) {
      console.error('재무 데이터 조회 오류:', err);
      setError(err instanceof Error ? err.message : '데이터를 불러올 수 없습니다.');
    } finally {
      setIsLoading(false);
    }
  };

  // 주요 지표 추출
  const getKeyMetrics = () => {
    const metrics = {
      assets: financialData.find(item => item.account_nm === '자산총계'),
      liabilities: financialData.find(item => item.account_nm === '부채총계'),
      equity: financialData.find(item => item.account_nm === '자본총계'),
      revenue: financialData.find(item => item.account_nm === '매출액'),
      operatingIncome: financialData.find(item => item.account_nm === '영업이익'),
      netIncome: financialData.find(item => item.account_nm === '당기순이익(손실)'),
    };
    return metrics;
  };

  const metrics = getKeyMetrics();

  const formatAmount = (amount: string) => {
    const num = parseInt(amount.replace(/,/g, ''));
    if (num >= 1000000000000) return `${(num / 1000000000000).toFixed(1)}조`;
    if (num >= 100000000) return `${(num / 100000000).toFixed(0)}억`;
    return amount;
  };

  const calculateChange = (current: string, previous: string) => {
    const curr = parseInt(current.replace(/,/g, ''));
    const prev = parseInt(previous.replace(/,/g, ''));
    const change = ((curr - prev) / prev * 100).toFixed(1);
    return parseFloat(change);
  };

  const reportTypes = [
    { code: '11011', name: '사업보고서' },
    { code: '11012', name: '반기보고서' },
    { code: '11013', name: '1분기보고서' },
    { code: '11014', name: '3분기보고서' },
  ];

  if (isLoading) {
    return (
      <div className="bg-white rounded-lg shadow-md p-8 text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
        <p className="mt-4 text-gray-600">재무 데이터를 불러오는 중...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
        <p className="text-red-600">⚠️ {error}</p>
        <button
          onClick={fetchFinancialData}
          className="mt-4 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
        >
          다시 시도
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* 헤더 */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-lg shadow-lg p-6 text-white">
        <div className="flex items-center gap-3 mb-4">
          <Building2 className="w-8 h-8" />
          <h2 className="text-3xl font-bold">{corpName}</h2>
        </div>
        
        {/* 필터 */}
        <div className="flex flex-wrap gap-4">
          <div>
            <label className="text-sm text-blue-100 block mb-1">사업연도</label>
            <select
              value={year}
              onChange={(e) => setYear(parseInt(e.target.value))}
              className="px-4 py-2 rounded-lg bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-300"
            >
              {Array.from({ length: 10 }, (_, i) => new Date().getFullYear() - i).map(y => (
                <option key={y} value={y}>{y}년</option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-sm text-blue-100 block mb-1">보고서 유형</label>
            <select
              value={reportType}
              onChange={(e) => setReportType(e.target.value)}
              className="px-4 py-2 rounded-lg bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-300"
            >
              {reportTypes.map(type => (
                <option key={type.code} value={type.code}>{type.name}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* 주요 지표 카드 */}
      {metrics.assets && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* 자산 */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600">총 자산</span>
              <DollarSign className="w-5 h-5 text-blue-600" />
            </div>
            <p className="text-2xl font-bold text-gray-900">
              {formatAmount(metrics.assets.thstrm_amount)}
            </p>
            {metrics.assets.frmtrm_amount && (
              <div className="flex items-center gap-1 mt-2 text-sm">
                {calculateChange(metrics.assets.thstrm_amount, metrics.assets.frmtrm_amount) > 0 ? (
                  <>
                    <TrendingUp className="w-4 h-4 text-green-600" />
                    <span className="text-green-600">
                      +{calculateChange(metrics.assets.thstrm_amount, metrics.assets.frmtrm_amount)}%
                    </span>
                  </>
                ) : (
                  <>
                    <TrendingDown className="w-4 h-4 text-red-600" />
                    <span className="text-red-600">
                      {calculateChange(metrics.assets.thstrm_amount, metrics.assets.frmtrm_amount)}%
                    </span>
                  </>
                )}
              </div>
            )}
          </div>

          {/* 매출 */}
          {metrics.revenue && (
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-gray-600">매출액</span>
                <TrendingUp className="w-5 h-5 text-green-600" />
              </div>
              <p className="text-2xl font-bold text-gray-900">
                {formatAmount(metrics.revenue.thstrm_amount)}
              </p>
              {metrics.revenue.frmtrm_amount && (
                <div className="flex items-center gap-1 mt-2 text-sm">
                  {calculateChange(metrics.revenue.thstrm_amount, metrics.revenue.frmtrm_amount) > 0 ? (
                    <>
                      <TrendingUp className="w-4 h-4 text-green-600" />
                      <span className="text-green-600">
                        +{calculateChange(metrics.revenue.thstrm_amount, metrics.revenue.frmtrm_amount)}%
                      </span>
                    </>
                  ) : (
                    <>
                      <TrendingDown className="w-4 h-4 text-red-600" />
                      <span className="text-red-600">
                        {calculateChange(metrics.revenue.thstrm_amount, metrics.revenue.frmtrm_amount)}%
                      </span>
                    </>
                  )}
                </div>
              )}
            </div>
          )}

          {/* 당기순이익 */}
          {metrics.netIncome && (
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-gray-600">당기순이익</span>
                <PieChart className="w-5 h-5 text-purple-600" />
              </div>
              <p className="text-2xl font-bold text-gray-900">
                {formatAmount(metrics.netIncome.thstrm_amount)}
              </p>
              {metrics.netIncome.frmtrm_amount && (
                <div className="flex items-center gap-1 mt-2 text-sm">
                  {calculateChange(metrics.netIncome.thstrm_amount, metrics.netIncome.frmtrm_amount) > 0 ? (
                    <>
                      <TrendingUp className="w-4 h-4 text-green-600" />
                      <span className="text-green-600">
                        +{calculateChange(metrics.netIncome.thstrm_amount, metrics.netIncome.frmtrm_amount)}%
                      </span>
                    </>
                  ) : (
                    <>
                      <TrendingDown className="w-4 h-4 text-red-600" />
                      <span className="text-red-600">
                        {calculateChange(metrics.netIncome.thstrm_amount, metrics.netIncome.frmtrm_amount)}%
                      </span>
                    </>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* 차트 */}
      {financialData.length > 0 && (
        <FinancialCharts data={financialData} />
      )}

      {/* AI 분석 */}
      {financialData.length > 0 && (
        <AIAnalysis
          financialData={financialData}
          corpName={corpName}
          year={year}
        />
      )}
    </div>
  );
}

