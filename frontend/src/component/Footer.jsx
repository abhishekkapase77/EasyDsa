import React from "react";

function Footer() {
  return (
    <footer className="footer footer-horizontal footer-center bg-gray-600 text-white rounded p-10">
      
      {/* Navigation Links */}
      <nav className="grid grid-flow-col gap-6 text-sm">
        <a href="/" className="link link-hover hover:text-blue-400 transition-colors">Home</a>
        <a href="/contact" className="link link-hover hover:text-blue-400 transition-colors">Contact</a>
      </nav>

      {/* Social Links */}
      <nav>
        <div className="grid grid-flow-col gap-6">
          {/* GitHub */}
          <a href="https://github.com/" target="_blank" rel="noopener noreferrer"
             className="hover:text-white transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24"
                 viewBox="0 0 24 24" className="fill-current">
              <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.09 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56v-2.01c-3.2.69-3.87-1.39-3.87-1.39-.53-1.34-1.3-1.7-1.3-1.7-1.06-.74.08-.73.08-.73 1.17.08 1.79 1.21 1.79 1.21 1.04 1.78 2.72 1.27 3.39.97.1-.75.41-1.27.75-1.56-2.56-.29-5.26-1.28-5.26-5.7 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.45.11-3.02 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.79 0c2.21-1.49 3.18-1.18 3.18-1.18.63 1.57.23 2.73.11 3.02.74.8 1.19 1.83 1.19 3.09 0 4.43-2.71 5.41-5.29 5.69.42.36.8 1.09.8 2.2v3.26c0 .31.21.68.79.56A11.52 11.52 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"/>
            </svg>
          </a>

          {/* LinkedIn */}
          <a href="https://linkedin.com/" target="_blank" rel="noopener noreferrer"
             className="hover:text-blue-500 transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24"
                 viewBox="0 0 24 24" className="fill-current">
              <path d="M20.45 20.45h-3.55v-5.56c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.95v5.65H9.37V9h3.41v1.56h.05c.48-.91 1.66-1.85 3.42-1.85 3.65 0 4.33 2.4 4.33 5.5v6.24ZM5.34 7.43a2.06 2.06 0 1 1 0-4.11 2.06 2.06 0 0 1 0 4.11ZM7.11 20.45H3.57V9h3.54v11.45ZM22.23 0H1.77C.8 0 0 .8 0 1.77v20.46C0 23.2.8 24 1.77 24h20.46c.97 0 1.77-.8 1.77-1.77V1.77C24 .8 23.2 0 22.23 0Z"/>
            </svg>
          </a>

          {/* Twitter */}
          <a href="https://twitter.com/" target="_blank" rel="noopener noreferrer"
             className="hover:text-sky-400 transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24"
                 viewBox="0 0 24 24" className="fill-current">
              <path d="M24 4.56c-.89.39-1.85.65-2.84.77a4.92 4.92 0 0 0 2.15-2.71c-.95.56-2 .96-3.13 1.18a4.92 4.92 0 0 0-8.39 4.49A13.96 13.96 0 0 1 1.67 3.15a4.9 4.9 0 0 0-.66 2.48c0 1.71.87 3.22 2.19 4.1a4.9 4.9 0 0 1-2.23-.62v.06c0 2.39 1.7 4.39 3.95 4.85a4.93 4.93 0 0 1-2.22.08c.62 1.95 2.43 3.37 4.57 3.41A9.86 9.86 0 0 1 0 19.54 13.9 13.9 0 0 0 7.55 22c9.05 0 14-7.5 14-14 0-.21 0-.42-.02-.63A10.06 10.06 0 0 0 24 4.56Z"/>
            </svg>
          </a>
        </div>
      </nav>

      {/* Copyright */}
      <aside>
        <p>
          © {new Date().getFullYear()} • Abhishek Kapase •{" "}
          <span className="font-semibold">DSA Visualizer</span>
        </p>
      </aside>
    </footer>
  );
}

export default Footer;
