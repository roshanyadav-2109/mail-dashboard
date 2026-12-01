import type { NextConfig } from 'next'

// Browser-side hardening for every response. Email previews render in sandboxed iframes (srcDoc),
// which these headers do not affect; they only stop other sites from framing or sniffing the app.
const securityHeaders = [
  { key: 'Content-Security-Policy', value: "frame-ancestors 'none'; base-uri 'self'; object-src 'none'" },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  // Unsubscribe and preference links carry a personal token in the path; never send it to other sites.
  { key: 'Referrer-Policy', value: 'no-referrer' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=()' },
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains' },
  { key: 'X-Robots-Tag', value: 'noindex, nofollow' },
]

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // notify.iilmgn.space only serves IILM's public pages (unsubscribe, preferences, signup forms); anything else goes to the dashboard.
  async redirects() {
    return [
      {
        source: '/:path((?!unsubscribe|api/unsubscribe|preferences|subscribe|api/subscribe|_next|fonts|favicon.ico).*)',
        has: [{ type: 'host', value: 'notify.iilmgn.space' }],
        destination: 'https://notify.unknowniitians.com/:path',
        permanent: false,
      },
    ]
  },
  async headers() {
    return [{ source: '/:path*', headers: securityHeaders }]
  },
}

export default nextConfig
