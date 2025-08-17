import './globals.css'

export const metadata = {
  title: 'GameLearn - Educational Games for Kids',
  description: 'Fun educational games for children to learn subjects through play',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}