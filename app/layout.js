import "./google-name.css";
import './globals.css';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://kuzushi-kotowari.vercel.app';

const originalMetadata = {
  metadataBase: new URL(siteUrl),
  title: 'くずし理｜京都・五条のOmakase和食・日本料理',
  description: 'くずし理は京都市下京区・五条の日本料理店。月替わりのおまかせ料理、営業時間、予約、五条駅・清水五条駅からのアクセスをご案内します。',
  alternates: { canonical: '/' },
  openGraph: { title: 'くずし理｜京都・五条のOmakase和食', description: '京都・五条で月替わりのおまかせ料理を味わう日本料理店。店舗情報、予約、アクセスのご案内。', url: '/', siteName: 'くずし理', locale: 'ja_JP', type: 'website' },
  twitter: { card: 'summary_large_image', title: 'くずし理｜京都・五条のOmakase和食', description: '月替わりのおまかせ料理、営業時間、予約、アクセス。' },
  robots: { index: true, follow: true },
  verification: { google: 'ayHXvvh7MAYyEd0yabm5xYrI98qeN_1bfcLkvUPkbrM' },
};

export default function RootLayout({ children }) {
  return <html lang="ja"><body>{children}</body></html>;
}

export const metadata = {...originalMetadata, title:"くずし理｜京都・五条のOmakase和食", openGraph:{...originalMetadata.openGraph,title:"くずし理｜京都・五条のOmakase和食"},twitter:{...originalMetadata.twitter,title:"くずし理｜京都・五条のOmakase和食"}};
