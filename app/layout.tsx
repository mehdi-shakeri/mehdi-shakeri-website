import './globals.css'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
export const metadata={title:'Mehdi Shakeri | Robotics & Haptics Researcher',description:'PhD researcher working on robotics, haptics, control, AI, and intelligent systems.'}
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body><Header/>{children}<Footer/></body></html>}
