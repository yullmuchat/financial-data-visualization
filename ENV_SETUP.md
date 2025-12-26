# 🔐 환경 변수 설정 가이드

프로젝트를 실행하기 전에 반드시 환경 변수를 설정해야 합니다.

## 📝 설정 방법

### 1. 파일 생성

프로젝트 루트 디렉토리에 `.env.local` 파일을 생성하세요.

```
C:\Users\name\Desktop\CURSORAI-test-1\.env.local
```

### 2. 내용 입력

다음 내용을 복사하여 `.env.local` 파일에 붙여넣으세요:

```env
# OpenDart API Key (필수)
OPENDART_API_KEY=your_opendart_api_key_here

# OpenAI API Key (선택 - GPT 모델 사용 시)
OPENAI_API_KEY=your_openai_api_key_here

# Gemini API Key (선택 - Gemini 모델 사용 시)
GEMINI_API_KEY=your_gemini_api_key_here
```

### 3. 파일 저장

파일을 저장하고 개발 서버를 재시작하세요.

```bash
npm run dev
```

## 🔑 API 키 설명

### OpenDart API Key (필수)
- **용도**: 한국 상장 기업의 재무 데이터 조회
- **발급**: https://opendart.fss.or.kr/
- **무료**: 일 20,000건 요청 가능

### OpenAI API Key (선택)
- **용도**: GPT-4o-mini를 사용한 AI 재무 분석
- **발급**: https://platform.openai.com/api-keys
- **비용**: 사용량에 따라 과금 (매우 저렴)
- **모델**: gpt-4o-mini (빠르고 경제적)

### Gemini API Key (선택)
- **용도**: Google Gemini 2.0을 사용한 AI 재무 분석
- **발급**: https://ai.google.dev/
- **무료**: 일일 무료 할당량 제공
- **모델**: gemini-2.0-flash-exp

## ⚠️ 보안 주의사항

1. `.env.local` 파일은 **절대 GitHub에 커밋하지 마세요**
2. 이미 `.gitignore`에 포함되어 있어 자동으로 제외됩니다
3. API 키가 노출되면 즉시 재발급하세요

## 🚀 Vercel 배포 시

Vercel 대시보드에서 환경 변수를 설정하세요:

1. Vercel 프로젝트 선택
2. Settings → Environment Variables
3. 위의 환경 변수들을 추가
4. 재배포

## ❓ 문제 해결

### "API 키가 설정되지 않았습니다" 오류
- `.env.local` 파일이 프로젝트 루트에 있는지 확인
- 파일 이름이 정확한지 확인 (`.env.local`)
- 개발 서버를 재시작

### AI 분석이 작동하지 않음
- 최소 하나의 AI API 키(OpenAI 또는 Gemini)가 설정되어 있는지 확인
- API 키가 유효한지 확인 (만료되지 않았는지)
- 브라우저 콘솔에서 오류 메시지 확인

## 📊 API 사용량 모니터링

- **OpenDart**: https://opendart.fss.or.kr/
- **OpenAI**: https://platform.openai.com/usage
- **Gemini**: https://ai.google.dev/

