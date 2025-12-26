import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: '재무 데이터 시각화 분석 서비스',
  description: '누구나 쉽게 이해할 수 있는 재무 데이터 시각화 및 AI 분석 서비스',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ko">
      <body className="bg-gray-50 min-h-screen">{children}</body>
    </html>
  )
}

