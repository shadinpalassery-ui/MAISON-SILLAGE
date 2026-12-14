import type {Metadata} from 'next';import type {ReactNode} from 'react';import './globals.css';import {StoreProvider} from '@/context/Store';import {Header,Footer} from '@/components/ClientShell';
export const metadata:Metadata={title:'Maison Sillage — Haute Parfumerie',description:'Small-batch eaux de parfum, composed slowly in Grasse.'};
export default function RootLayout({children}:{children:ReactNode}){return <html lang="en"><body><StoreProvider><Header/><main>{children}</main><Footer/></StoreProvider></body></html>}
