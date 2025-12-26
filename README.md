# 📊 재무 데이터 시각화 분석 서비스

누구나 쉽게 이해할 수 있는 기업 재무 데이터 시각화 및 AI 분석 서비스입니다.

## ✨ 주요 기능

1. **회사 검색**: corp.xml 데이터베이스에서 회사명, 영문명, 종목코드로 검색
2. **재무 데이터 시각화**: OpenDart API로 실제 재무 데이터를 가져와 차트로 시각화
3. **AI 분석**: GPT-4o-mini 또는 Gemini AI로 재무 정보를 쉽게 분석하여 설명 (모델 선택 가능)

## 🚀 시작하기

### 1. 의존성 설치

```bash
npm install
```

### 2. corp.xml을 JSON으로 변환

corp.xml 파일을 Downloads 폴더에 위치시킨 후:

```bash
node scripts/convert-corp-xml.js
```

### 3. 환경 변수 설정

프로젝트 루트에 `.env.local` 파일을 생성하고 다음 내용을 추가:

```env
# OpenDart API Key (필수)
OPENDART_API_KEY=your_opendart_api_key_here

# OpenAI API Key (선택 - GPT 모델 사용 시)
OPENAI_API_KEY=your_openai_api_key_here

# Gemini API Key (선택 - Gemini 모델 사용 시)
GEMINI_API_KEY=your_gemini_api_key_here
```

> **참고**: OpenAI와 Gemini 중 최소 하나의 API 키만 있어도 AI 분석 기능을 사용할 수 있습니다.

### 4. 개발 서버 실행

```bash
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000)을 열어 확인하세요.

## 🛠️ 기술 스택

- **Frontend**: Next.js 14, React 18, TypeScript
- **Styling**: Tailwind CSS
- **Charts**: Recharts
- **AI**: OpenAI GPT-4o-mini, Google Gemini 2.0 Flash (선택 가능)
- **API**: OpenDart API
- **Deployment**: Vercel

## 📁 프로젝트 구조

```
├── app/
│   ├── api/                    # API 라우트
│   │   ├── financial-data/     # OpenDart API 연동
│   │   ├── ai-analysis/        # Gemini AI 분석
│   │   └── ai-analysis-openai/ # OpenAI GPT 분석
│   ├── layout.tsx              # 레이아웃
│   ├── page.tsx                # 메인 페이지
│   └── globals.css             # 글로벌 스타일
├── components/
│   ├── CompanySearch.tsx       # 회사 검색 컴포넌트
│   ├── FinancialDashboard.tsx  # 재무 대시보드
│   ├── FinancialCharts.tsx     # 차트 컴포넌트
│   └── AIAnalysis.tsx          # AI 분석 컴포넌트
├── public/
│   └── data/
│       └── corps.json          # 회사 데이터 (변환된 파일)
└── scripts/
    └── convert-corp-xml.js     # XML to JSON 변환 스크립트
```

## 🌐 Vercel 배포

### 1. Vercel에 프로젝트 연결

```bash
npm install -g vercel
vercel
```

### 2. 환경 변수 설정

Vercel 대시보드에서 다음 환경 변수를 추가:

- `OPENDART_API_KEY` (필수)
- `OPENAI_API_KEY` (선택)
- `GEMINI_API_KEY` (선택)

### 3. 배포

```bash
vercel --prod
```

## 📊 사용 방법

1. **회사 검색**: 검색창에 회사명이나 종목코드 입력
2. **회사 선택**: 검색 결과에서 원하는 회사 클릭
3. **데이터 조회**: 연도와 보고서 유형 선택
4. **차트 확인**: 자동 생성된 재무 차트 확인
5. **AI 분석**: GPT-4o-mini 또는 Gemini 2.0 모델 선택 후 "AI 분석 시작" 클릭

## 📝 API 정보

### OpenDart API

- 문서: https://opendart.fss.or.kr/
- 제공 데이터: 단일회사 주요계정 (재무상태표, 손익계산서)

### OpenAI API

- 문서: https://platform.openai.com/docs/
- 사용 모델: gpt-4o-mini (빠르고 경제적)

### Gemini API

- 문서: https://ai.google.dev/
- 사용 모델: gemini-2.0-flash-exp

## ⚠️ 주의사항

- API 키는 절대 공개 저장소에 커밋하지 마세요
- `.env.local` 파일은 `.gitignore`에 포함되어 있습니다
- OpenDart API는 요청 제한이 있으니 주의하세요 (일반적으로 20,000건/일)

## 📄 라이선스

이 프로젝트는 교육 및 개인 학습 목적으로 제작되었습니다.

