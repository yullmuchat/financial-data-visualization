'use client';

import { useState } from 'react';
import CompanySearch from '@/components/CompanySearch';
import FinancialDashboard from '@/components/FinancialDashboard';

export default function Home() {
  const [selectedCompany, setSelectedCompany] = useState<{
    corpCode: string;
    corpName: string;
  } | null>(null);

  return (
    <main className="min-h-screen p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            📊 재무 데이터 시각화 분석
          </h1>
          <p className="text-gray-600">
            기업 재무정보를 쉽게 이해하고 AI 분석으로 인사이트를 얻으세요
          </p>
        </header>

        <div className="mb-8">
          <CompanySearch onSelectCompany={setSelectedCompany} />
        </div>

        {selectedCompany && (
          <FinancialDashboard
            corpCode={selectedCompany.corpCode}
            corpName={selectedCompany.corpName}
          />
        )}
      </div>
    </main>
  );
}

