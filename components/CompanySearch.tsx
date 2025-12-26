'use client';

import { useState, useEffect, useMemo } from 'react';
import { Search } from 'lucide-react';

interface Company {
  corp_code: string;
  corp_name: string;
  corp_eng_name: string;
  stock_code: string;
  modify_date: string;
}

interface CompanySearchProps {
  onSelectCompany: (company: { corpCode: string; corpName: string }) => void;
}

export default function CompanySearch({ onSelectCompany }: CompanySearchProps) {
  const [companies, setCompanies] = useState<Company[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // 회사 데이터 로드
    fetch('/data/corps.json')
      .then(res => res.json())
      .then(data => {
        setCompanies(data);
        setIsLoading(false);
      })
      .catch(err => {
        console.error('회사 데이터 로드 실패:', err);
        setIsLoading(false);
      });
  }, []);

  // 검색 결과 필터링
  const filteredCompanies = useMemo(() => {
    if (!searchTerm.trim()) return [];
    
    const term = searchTerm.toLowerCase().trim();
    return companies
      .filter(company => 
        company.corp_name.toLowerCase().includes(term) ||
        company.corp_eng_name.toLowerCase().includes(term) ||
        company.stock_code.includes(term)
      )
      .slice(0, 10); // 최대 10개만 표시
  }, [companies, searchTerm]);

  const handleSelectCompany = (company: Company) => {
    onSelectCompany({
      corpCode: company.corp_code,
      corpName: company.corp_name
    });
    setSearchTerm(company.corp_name);
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="relative">
        <div className="flex items-center gap-2 mb-2">
          <Search className="w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="회사명, 영문명, 종목코드로 검색 (예: 삼성전자, Samsung, 005930)"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            disabled={isLoading}
          />
        </div>
        
        {isLoading && (
          <p className="text-sm text-gray-500 mt-2">회사 데이터 로딩 중...</p>
        )}

        {/* 검색 결과 드롭다운 */}
        {searchTerm && filteredCompanies.length > 0 && (
          <div className="absolute z-10 w-full mt-2 bg-white border border-gray-200 rounded-lg shadow-lg max-h-96 overflow-y-auto">
            {filteredCompanies.map((company) => (
              <button
                key={company.corp_code}
                onClick={() => handleSelectCompany(company)}
                className="w-full px-4 py-3 text-left hover:bg-blue-50 border-b border-gray-100 last:border-b-0 transition-colors"
              >
                <div className="font-medium text-gray-900">{company.corp_name}</div>
                <div className="text-sm text-gray-500 mt-1">
                  {company.corp_eng_name}
                  {company.stock_code && (
                    <span className="ml-2 text-blue-600">({company.stock_code})</span>
                  )}
                </div>
                <div className="text-xs text-gray-400 mt-1">
                  기업코드: {company.corp_code}
                </div>
              </button>
            ))}
          </div>
        )}

        {/* 검색 결과 없음 */}
        {searchTerm && !isLoading && filteredCompanies.length === 0 && (
          <div className="absolute z-10 w-full mt-2 bg-white border border-gray-200 rounded-lg shadow-lg p-4">
            <p className="text-gray-500 text-center">검색 결과가 없습니다.</p>
          </div>
        )}
      </div>

      <p className="text-xs text-gray-400 mt-3">
        💡 팁: 검색 후 회사를 선택하면 재무 데이터를 확인할 수 있습니다.
      </p>
    </div>
  );
}

