import './globals.css'

export const metadata = {
  title: 'BSBD Brand Shop Bangladesh',
  description: 'Free Fire, PUBG ও আরও গেমিং পণ্য',
}

export default function RootLayout({ children }) {
  return (
    <html lang="bn">
      <body>{children}</body>
    </html>
  )
}
