
export const metadata = {
  title: 'Sure Odds',
  description: 'Fixed odds sure returns',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <header className="header">
          <a href="/" className="logo">SURE<span>ODDS</span></a>
          <nav>
            <a href="/sites">Sites</a>
            <a href="/my-odds">My Odds</a>
          </nav>
        </header>

        <main className="wrap">{children}</main>

        <a className="wa" href="https://wa.me/254700000000" target="_blank">
          WhatsApp
        </a>

        <style>{`
          *{box-sizing:border-box;font-family:Arial,sans-serif}
          body{margin:0;background:#0f0f0f;color:#fff}
          a{color:#fff;text-decoration:none}
          .header{display:flex;justify-content:space-between;align-items:center;padding:16px;background:#171717;position:sticky;top:0;z-index:10}
          .logo{font-size:22px;font-weight:800}
          .logo span{color:#facc15}
          nav a{margin-left:16px;font-size:14px}
          .wrap{max-width:900px;margin:auto;padding:20px}
          .card{background:#1c1c1c;border:1px solid #2a2a2a;border-radius:14px;padding:20px;margin:14px 0}
          input,select,textarea{width:100%;padding:14px;margin:8px 0;background:#111;border:1px solid #333;border-radius:10px;color:#fff;font-size:16px}
          .btn{background:#facc15;color:#000;border:0;padding:15px 20px;border-radius:10px;font-weight:800;width:100%;cursor:pointer;font-size:16px}
          .grid{display:grid;grid-template-columns:1fr 1fr;gap:14px}
          .site{background:#1c1c1c;padding:28px 10px;border-radius:14px;text-align:center;font-weight:800;border:1px solid #2a2a2a}
          .wa{position:fixed;right:16px;bottom:16px;background:#25D366;color:#fff;padding:14px 18px;border-radius:30px;font-weight:800;box-shadow:0 4px 20px rgba(0,0,0,.5)}
          .yellow{color:#facc15}
        `}</style>
      </body>
    </html>
  )
}
