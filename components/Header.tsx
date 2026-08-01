import Link from 'next/link'
export function Header(){return <header className="container nav"><Link href="/"><strong>Mehdi Shakeri</strong></Link><nav className="links"><Link href="/about">About</Link><Link href="/projects">Projects</Link><Link href="/publications">Publications</Link><Link href="/teaching">Teaching</Link><Link href="/contact">Contact</Link></nav></header>}
