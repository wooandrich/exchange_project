# Exchange Rate Converter

실시간 환율 정보를 제공하는 다국어 지원 웹 애플리케이션입니다.

## 주요 기능

- 🌍 **다국어 지원**: 한국어, 일본어, 영어
- 💱 **실시간 환율 변환**: 10개 주요 통화 지원
- 📱 **반응형 디자인**: 모바일, 태블릿, 데스크톱 모두 지원
- ⚡ **빠른 성능**: SSR과 ISR을 통한 최적화
- 🎨 **모던한 UI**: Tailwind CSS 기반 디자인

## 지원 통화

- USD (미국 달러)
- EUR (유로)
- JPY (일본 엔)
- GBP (영국 파운드)
- CNY (중국 위안)
- KRW (한국 원)
- AUD (호주 달러)
- CAD (캐나다 달러)
- CHF (스위스 프랑)
- HKD (홍콩 달러)

## 기술 스택

- **Framework**: Next.js 15
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **i18n**: next-intl
- **API**: ExchangeRate-API (무료)

## 시작하기

### 필수 요구사항

- Node.js 18.x 이상
- npm 또는 yarn

### 설치

```bash
# 저장소 클론
git clone https://github.com/your-username/exchange.git

# 디렉토리 이동
cd exchange

# 패키지 설치
npm install
```

### 개발 서버 실행

```bash
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000)을 열어 확인하세요.

### 빌드

```bash
npm run build
npm start
```

## 프로젝트 구조

```
exchange/
├── app/
│   ├── [locale]/          # 다국어 라우팅
│   │   ├── layout.tsx
│   │   └── page.tsx
│   └── globals.css
├── components/
│   ├── CurrencyConverter.tsx
│   └── LanguageSwitcher.tsx
├── lib/
│   └── exchange-rate.ts
├── messages/
│   ├── ko.json
│   ├── ja.json
│   └── en.json
├── types/
│   └── currency.ts
├── i18n.ts
├── middleware.ts
└── next.config.ts
```

## 환경 변수

현재는 무료 API를 사용하므로 환경 변수가 필요하지 않습니다. 유료 API로 전환하려면 `.env.local` 파일을 생성하고 API 키를 추가하세요:

```bash
NEXT_PUBLIC_API_KEY=your_api_key_here
```

## 라이센스

MIT License - 자세한 내용은 [LICENSE](LICENSE) 파일을 참조하세요.

## 기여

이슈와 PR은 언제나 환영합니다!

## 참고

- [Next.js Documentation](https://nextjs.org/docs)
- [next-intl Documentation](https://next-intl-docs.vercel.app/)
- [ExchangeRate-API](https://exchangerate-api.com/)
