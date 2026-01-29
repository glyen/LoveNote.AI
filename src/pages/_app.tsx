import '@/styles/globals.css';
import type { AppProps } from 'next/app';
import Head from 'next/head';

export default function App({ Component, pageProps }: AppProps) {
  return (
    <>
      <Head>
        <title>LoveNote.AI - Say it better. Feel it deeper.</title>
        <meta name="description" content="Turn your feelings into beautiful love notes with AI. Perfect for Valentine's Day and special moments." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
        
        {/* Open Graph */}
        <meta property="og:title" content="LoveNote.AI - Express Love Beautifully" />
        <meta property="og:description" content="AI-powered love notes that sound human. Perfect for Valentine's Day ❤️" />
        <meta property="og:image" content="/og-image.png" />
        <meta property="og:url" content="https://lovenote.ai" />
        <meta property="og:type" content="website" />
        
        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="LoveNote.AI" />
        <meta name="twitter:description" content="Turn feelings into words that touch the heart ❤️" />
        <meta name="twitter:image" content="/twitter-image.png" />
        
        {/* Theme */}
        <meta name="theme-color" content="#E63946" />
      </Head>
      <Component {...pageProps} />
    </>
  );
}