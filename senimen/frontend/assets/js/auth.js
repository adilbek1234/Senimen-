function getToken(){ return localStorage.getItem('token'); }
function getUser(){ try{return JSON.parse(localStorage.getItem('user')||'null');}catch{return null;} }
function isLoggedIn(){ return !!getToken() && !!getUser(); }
function hasRole(role){ const u=getUser(); return u && (u.role||'').toLowerCase()===role.toLowerCase(); }
function requireAuth(){ if(!isLoggedIn()) location.href='/frontend/login.html'; }
function requireRole(...roles){ requireAuth(); const u=getUser(); if(!u) return location.href='/frontend/login.html'; const ur=(u.role||'').toLowerCase(); if(!roles.map(r=>r.toLowerCase()).includes(ur)) location.href='/frontend/index.html'; }
function logout(){ localStorage.removeItem('token'); localStorage.removeItem('user'); location.href='/frontend/index.html'; }

function renderNavbar(){
  const u = getUser();
  const authLinks = u? `
    <a class="hover:text-blue-700 text-base" href="/frontend/profile.html">${u.name}</a>
    ${hasRole('organizer')?'<a class="hover:text-blue-700 text-base" href="/frontend/org-dashboard.html">Organizer</a>':''}
    ${hasRole('admin')?'<a class="hover:text-blue-700 text-base" href="/frontend/admin-dashboard.html">Admin</a>':''}
    <button id="logoutBtn" class="ml-3 bg-gray-900 text-white rounded px-4 py-2 text-base hover:bg-gray-800">Logout</button>
  `: `
    <a class="hover:text-blue-700 text-base" href="/frontend/register.html">Register</a>
    <a class="hover:text-blue-700 text-base" href="/frontend/login.html">Login</a>
  `;
  const html = `
  <header class="sticky top-0 z-50 bg-white/80 backdrop-blur border-b">
    <div class="container mx-auto px-4 py-5 flex items-center justify-between">
      <a class="flex items-center space-x-2" href="/frontend/index.html">
        <img src="/frontend/assets/img/brand-logo.png" alt="Senimen" class="h-12 w-auto" onerror="this.onerror=null;this.src='/frontend/assets/img/logo.svg'"/>
        <span class="text-3xl font-bold text-slate-900">Senimen</span>
      </a>
      <nav class="space-x-6 text-slate-700">
        <a class="hover:text-blue-700" href="/frontend/events.html">Events</a>
        <a class="hover:text-blue-700" href="/frontend/about.html">About</a>
        <a class="hover:text-blue-700" href="/frontend/sponsors.html">Sponsors</a>
        ${authLinks}
      </nav>
    </div>
  </header>`;
  const c = document.createElement('div'); c.innerHTML = html; document.body.prepend(c);
  const lb = document.getElementById('logoutBtn'); if(lb) lb.onclick=logout;
}

function renderFooter(){
  const html = `
  <footer class="mt-14 border-t">
    <div class="container mx-auto px-4 py-12 text-base text-slate-600 flex flex-col md:flex-row md:items-center md:justify-between">
      <div class="flex items-center space-x-3">
        <img src="/frontend/assets/img/logo.svg" alt="Senimen" class="h-8 w-auto"/>
        <span class="text-slate-700">© ${new Date().getFullYear()} Senimen</span>
      </div>
      <div class="mt-8 md:mt-0 flex items-center space-x-6">
        <div>
          <div class="text-slate-900 font-semibold text-lg">Подпишись на наш Telegram</div>
          <div class="text-slate-600">Узнавай новости и анонсы событий</div>
          <a href="https://t.me/senimenvolu" target="_blank" rel="noopener" class="inline-block mt-1 text-blue-700 hover:text-blue-800 underline">t.me/senimenvolu</a>
        </div>
        <img src="/frontend/assets/img/tg-qr.jpg" alt="Telegram QR" class="h-24 w-24 rounded-md border border-slate-200" onerror="if(this.src.indexOf('tg-qr.png')===-1){this.src='/frontend/assets/img/tg-qr.png';}else{this.style.display='none';}"/>
      </div>
      <div class="space-x-5 mt-8 md:mt-0">
        <a class="hover:text-blue-700" href="/frontend/index.html">Home</a>
        <a class="hover:text-blue-700" href="#">About</a>
        <a class="hover:text-blue-700" href="#">Sponsors</a>
      </div>
    </div>
  </footer>`;
  const c = document.createElement('div'); c.innerHTML = html; document.body.appendChild(c);
}
