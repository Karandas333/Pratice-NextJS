import Navbar from '@/components/Navbar'
import './globals.css'
import { ThemeProvider } from '@/components/theme-provider'

export const metadata = {
  title: 'Pratice',
  description: 'for pratice',
}



export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        
      <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
            >
          <Navbar />
            {children}
          </ThemeProvider>
        </body>
    </html>
  )
}
