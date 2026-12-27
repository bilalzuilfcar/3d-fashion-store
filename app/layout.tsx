import type { ReactNode } from 'react';
import './globals.css';
export const metadata = {title:'LUMINA | The Fashion House',description:'Explore an interactive fashion showroom.'};
export default function Layout({children}:{children:ReactNode}) {return <html lang="en"><body>{children}</body></html>}