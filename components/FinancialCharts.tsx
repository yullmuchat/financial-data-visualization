'use client';

import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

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

interface FinancialChartsProps {
  data: FinancialItem[];
}

const COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#EC4899'];

export default function FinancialCharts({ data }: FinancialChartsProps) {
  // 재무상태표 데이터 (BS)
  const balanceSheetData = data.filter(item => item.sj_div === 'BS');
  
  // 손익계산서 데이터 (IS)
  const incomeStatementData = data.filter(item => item.sj_div === 'IS');

  // 자산/부채/자본 파이 차트 데이터
  const assetComposition = balanceSheetData
    .filter(item => ['유동자산', '비유동자산'].includes(item.account_nm))
    .map(item => ({
      name: item.account_nm,
      value: parseInt(item.thstrm_amount.replace(/,/g, '')) / 1000000000000, // 조 단위
    }));

  const liabilityEquityComposition = balanceSheetData
    .filter(item => ['부채총계', '자본총계'].includes(item.account_nm))
    .map(item => ({
      name: item.account_nm,
      value: parseInt(item.thstrm_amount.replace(/,/g, '')) / 1000000000000, // 조 단위
    }));

  // 연도별 추이 데이터
  const getTrendData = (accountNames: string[]) => {
    const result: any[] = [];
    
    accountNames.forEach(name => {
      const item = data.find(d => d.account_nm === name);
      if (item) {
        const thstrm = parseInt(item.thstrm_amount.replace(/,/g, '')) / 1000000000000;
        const frmtrm = item.frmtrm_amount ? parseInt(item.frmtrm_amount.replace(/,/g, '')) / 1000000000000 : 0;
        const bfefrmtrm = item.bfefrmtrm_amount ? parseInt(item.bfefrmtrm_amount.replace(/,/g, '')) / 1000000000000 : 0;

        if (bfefrmtrm > 0) {
          result.push({
            year: item.bfefrmtrm_dt?.substring(0, 4) || '전전기',
            [name]: bfefrmtrm,
          });
        }
        if (frmtrm > 0) {
          const existingYear = result.find(r => r.year === (item.frmtrm_dt?.substring(0, 4) || '전기'));
          if (existingYear) {
            existingYear[name] = frmtrm;
          } else {
            result.push({
              year: item.frmtrm_dt?.substring(0, 4) || '전기',
              [name]: frmtrm,
            });
          }
        }
        if (thstrm > 0) {
          const existingYear = result.find(r => r.year === (item.thstrm_dt?.substring(0, 4) || '당기'));
          if (existingYear) {
            existingYear[name] = thstrm;
          } else {
            result.push({
              year: item.thstrm_dt?.substring(0, 4) || '당기',
              [name]: thstrm,
            });
          }
        }
      }
    });

    // 연도별로 데이터 병합
    const mergedData: { [key: string]: any } = {};
    result.forEach(item => {
      if (!mergedData[item.year]) {
        mergedData[item.year] = { year: item.year };
      }
      Object.keys(item).forEach(key => {
        if (key !== 'year') {
          mergedData[item.year][key] = item[key];
        }
      });
    });

    return Object.values(mergedData).sort((a, b) => a.year.localeCompare(b.year));
  };

  const assetTrendData = getTrendData(['자산총계', '부채총계', '자본총계']);
  const profitTrendData = getTrendData(['매출액', '영업이익', '당기순이익(손실)']);

  return (
    <div className="space-y-6">
      {/* 자산 구성 */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-4">📊 자산 구성</h3>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {assetComposition.length > 0 && (
            <div>
              <h4 className="text-sm font-medium text-gray-600 mb-2 text-center">자산 분류</h4>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={assetComposition}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(1)}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {assetComposition.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value: any) => `${value.toFixed(2)}조`} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          )}

          {liabilityEquityComposition.length > 0 && (
            <div>
              <h4 className="text-sm font-medium text-gray-600 mb-2 text-center">부채 vs 자본</h4>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={liabilityEquityComposition}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(1)}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {liabilityEquityComposition.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index + 2]} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value: any) => `${value.toFixed(2)}조`} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>
      </div>

      {/* 재무상태 추이 */}
      {assetTrendData.length > 0 && (
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-xl font-bold text-gray-900 mb-4">📈 재무상태 추이</h3>
          <ResponsiveContainer width="100%" height={400}>
            <BarChart data={assetTrendData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="year" />
              <YAxis label={{ value: '단위: 조', angle: -90, position: 'insideLeft' }} />
              <Tooltip formatter={(value: any) => `${value.toFixed(2)}조`} />
              <Legend />
              <Bar dataKey="자산총계" fill="#3B82F6" name="자산총계" />
              <Bar dataKey="부채총계" fill="#EF4444" name="부채총계" />
              <Bar dataKey="자본총계" fill="#10B981" name="자본총계" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* 손익 추이 */}
      {profitTrendData.length > 0 && (
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-xl font-bold text-gray-900 mb-4">💰 수익성 추이</h3>
          <ResponsiveContainer width="100%" height={400}>
            <LineChart data={profitTrendData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="year" />
              <YAxis label={{ value: '단위: 조', angle: -90, position: 'insideLeft' }} />
              <Tooltip formatter={(value: any) => `${value.toFixed(2)}조`} />
              <Legend />
              <Line
                type="monotone"
                dataKey="매출액"
                stroke="#3B82F6"
                strokeWidth={2}
                name="매출액"
              />
              <Line
                type="monotone"
                dataKey="영업이익"
                stroke="#10B981"
                strokeWidth={2}
                name="영업이익"
              />
              <Line
                type="monotone"
                dataKey="당기순이익(손실)"
                stroke="#8B5CF6"
                strokeWidth={2}
                name="당기순이익"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}

