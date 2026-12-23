import "server-only";
import crypto from "node:crypto";
import {
  formatDate,
  formatTime,
  STATUS_LABEL,
  type AdminRow,
} from "@/lib/admin-rows";

/**
 * /admin is served as plain HTML from route handlers instead of a page, so the
 * site layout (Meta Pixel, pop-ups, WhatsApp button) never loads next to
 * students' private details.
 */
export function esc(value: string): string {
  return value.replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ] as string
  );
}

export const PRIVATE_HEADERS = {
  "Cache-Control": "private, no-store",
  "X-Robots-Tag": "noindex, nofollow, noarchive",
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "same-origin",
};

const CSS = `
*{box-sizing:border-box}
body{margin:0;background:#f7fbfd;color:#0c172f;font:14px/1.45 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}
a{color:#0d2266}
button,input{font:inherit}
:focus-visible{outline:2px solid #1a3a8f;outline-offset:2px}
.btn{display:inline-flex;align-items:center;min-height:40px;padding:0 16px;border:1px solid #c6d0dd;border-radius:8px;background:#fff;color:#0c172f;font-weight:600;text-decoration:none;cursor:pointer;white-space:nowrap}
.btn.main{background:#011141;border-color:#011141;color:#fff}
.login{max-width:380px;margin:12vh auto 0;padding:0 16px}
.login h1{font-size:24px;margin:0 0 4px}
.login p{margin:0 0 20px;color:#535f6f}
.login label{display:block;font-weight:600;margin-bottom:6px}
.login input{width:100%;height:46px;padding:0 12px;border:1px solid #c6d0dd;border-radius:8px;background:#fff;font-size:16px}
.login .btn{width:100%;justify-content:center;margin-top:14px;height:46px}
.login .err{margin:12px 0 0;color:#b80c18;font-weight:600}
header{display:flex;flex-wrap:wrap;gap:12px;align-items:center;justify-content:space-between;padding:14px 16px;background:#011141;color:#fff}
header h1{font-size:18px;margin:0}
header .acts{display:flex;gap:8px}
header form{margin:0}
.bar{display:flex;flex-wrap:wrap;gap:8px;align-items:center;padding:12px 16px}
.bar input{flex:1 1 220px;max-width:360px;height:40px;padding:0 12px;border:1px solid #c6d0dd;border-radius:8px;background:#fff;font-size:16px}
.tab[aria-pressed=true]{background:#011141;border-color:#011141;color:#fff}
.tab b{margin-left:6px;font-variant-numeric:tabular-nums}
.wrap{overflow:auto;max-height:calc(100dvh - 190px);margin:0 16px;border:1px solid #c6d0dd;background:#fff}
table{border-collapse:separate;border-spacing:0;width:100%}
th,td{padding:8px 12px;border-right:1px solid #dfe5ed;border-bottom:1px solid #dfe5ed;text-align:left;white-space:nowrap;vertical-align:middle}
th{position:sticky;top:0;z-index:1;background:#e3ebf3;font-weight:700}
td.num,td.dt{font-variant-numeric:tabular-nums}
td.num{color:#535f6f}
td.txt{white-space:normal;min-width:140px;max-width:260px;overflow-wrap:anywhere}
td.mail{min-width:220px}
tbody tr:hover td{background:#f3f7fb}
.s-sent{color:#08663f;font-weight:600}.s-none{color:#8a4b00;font-weight:600}.s-repeat{color:#535f6f}
.shot{display:block;width:44px;height:56px;padding:0;border:1px solid #c6d0dd;border-radius:4px;background:#ecf3f8;overflow:hidden;cursor:zoom-in}
.shot img{display:block;width:100%;height:100%;object-fit:cover;font-size:10px}
.wa{display:inline-block;margin-left:8px;font-weight:600}
.empty{padding:40px 16px;text-align:center;color:#535f6f}
.foot{padding:10px 16px 24px;color:#535f6f}
dialog{border:0;border-radius:12px;padding:12px;max-width:min(94vw,560px);max-height:94dvh}
dialog::backdrop{background:rgba(1,17,65,.7)}
dialog img{display:block;max-width:100%;max-height:calc(94dvh - 110px);margin:0 auto}
dialog .top{display:flex;gap:12px;align-items:center;justify-content:space-between;margin-bottom:10px}
[hidden]{display:none!important}
`;

const SCRIPT = `
const rows=[...document.querySelectorAll('tbody tr')];
const q=document.getElementById('q'),none=document.getElementById('none');
const tabs=[...document.querySelectorAll('.tab')];
let filter='all';
function apply(){
  const words=q.value.toLowerCase().split(/\\s+/).filter(Boolean);
  let shown=0;
  for(const r of rows){
    const text=r.dataset.q;
    const ok=(filter==='all'||r.dataset.s===filter)&&words.every(w=>text.includes(w));
    r.hidden=!ok;if(ok)shown++;
  }
  none.hidden=shown>0;
}
q.addEventListener('input',apply);
for(const t of tabs)t.addEventListener('click',()=>{
  filter=t.dataset.f;
  for(const o of tabs)o.setAttribute('aria-pressed',String(o===t));
  apply();
});
const dlg=document.getElementById('dlg'),big=document.getElementById('big'),who=document.getElementById('who');
document.addEventListener('click',e=>{
  const b=e.target.closest('.shot');
  if(b){big.src=b.dataset.src;who.textContent=b.dataset.name;dlg.showModal();}
  else if(e.target===dlg||e.target.id==='close')dlg.close();
});
dlg.addEventListener('close',()=>big.removeAttribute('src'));
`;

function htmlResponse(title: string, body: string, status = 200, script = "") {
  const nonce = crypto.randomBytes(16).toString("base64");
  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>${esc(title)}</title><link rel="icon" href="/icon.png"><style nonce="${nonce}">${CSS}</style></head><body>${body}${
    script ? `<script nonce="${nonce}">${script}</script>` : ""
  }</body></html>`;
  return new Response(html, {
    status,
    headers: {
      ...PRIVATE_HEADERS,
      "Content-Type": "text/html; charset=utf-8",
      "Content-Security-Policy": `default-src 'none'; style-src 'nonce-${nonce}'; script-src 'nonce-${nonce}'; img-src 'self' https://*.supabase.co; form-action 'self'; frame-ancestors 'none'; base-uri 'none'`,
    },
  });
}

export function loginPage(error?: string, status = 200) {
  return htmlResponse(
    "Login | AI Hunar",
    `<main class="login"><h1>AI Hunar registrations</h1><p>Private page. Enter your password to continue.</p>
<form method="post" action="/admin"><label for="p">Password</label>
<input id="p" name="password" type="password" autocomplete="current-password" required autofocus>
${error ? `<p class="err" role="alert">${esc(error)}</p>` : ""}
<button class="btn main">Log in</button></form></main>`,
    status
  );
}

export function messagePage(heading: string, text: string, status: number) {
  return htmlResponse(
    heading,
    `<main class="login"><h1>${esc(heading)}</h1><p>${esc(text)}</p><a class="btn" href="/admin">Try again</a></main>`,
    status
  );
}

function tableRow(row: AdminRow, number: number): string {
  const { payment } = row;
  const search = [
    row.name,
    row.email,
    row.whatsapp,
    row.whatsapp.replace(/\D/g, ""),
    row.phone,
    payment?.senderName ?? "",
    formatDate(row.createdAt),
  ]
    .join(" ")
    .toLowerCase();
  const src = `/admin/receipt/${esc(row.id)}`;
  return `<tr data-s="${row.status}" data-q="${esc(search)}">
<td class="num">${number}</td>
<td class="dt">${formatDate(row.createdAt)}</td>
<td class="dt">${formatTime(row.createdAt)}</td>
<td class="txt">${esc(row.name)}</td>
<td class="dt">${esc(row.whatsapp)}<a class="wa" href="https://wa.me/${row.phone}" target="_blank" rel="noopener noreferrer">Chat</a></td>
<td class="txt mail">${esc(row.email)}</td>
<td class="s-${row.status}">${STATUS_LABEL[row.status]}</td>
<td>${
    payment
      ? `<button type="button" class="shot" data-src="${src}" data-name="${esc(row.name)}" aria-label="Open screenshot from ${esc(row.name)}"><img src="${src}" alt="" loading="lazy" width="44" height="56"></button>`
      : ""
  }</td>
<td class="txt">${payment ? esc(payment.senderName) : ""}</td>
<td class="dt">${payment ? `${formatDate(payment.submittedAt)}, ${formatTime(payment.submittedAt)}` : ""}</td>
</tr>`;
}

export function registrationsPage(rows: AdminRow[]) {
  const count = (status: AdminRow["status"]) =>
    rows.filter((row) => row.status === status).length;
  const tab = (key: string, label: string, total: number) =>
    `<button type="button" class="btn tab" data-f="${key}" aria-pressed="${key === "all"}">${label}<b>${total}</b></button>`;
  const now = new Date().toISOString();

  return htmlResponse(
    "Registrations | AI Hunar",
    `<header><h1>AI Hunar registrations</h1><div class="acts"><a class="btn" href="/admin/export">Download for Excel</a>
<form method="post" action="/admin"><input type="hidden" name="action" value="logout"><button class="btn">Log out</button></form></div></header>
<div class="bar">${tab("all", "All", rows.length)}${tab("sent", "Screenshot sent", count("sent"))}${tab("none", "No screenshot", count("none"))}
<input id="q" type="search" placeholder="Search name, number or email" aria-label="Search registrations"></div>
<div class="wrap"><table><thead><tr><th>No.</th><th>Date</th><th>Time</th><th>Name</th><th>WhatsApp</th><th>Email</th><th>Status</th><th>Screenshot</th><th>Payment sender</th><th>Screenshot sent on</th></tr></thead>
<tbody>${rows.map((row, i) => tableRow(row, rows.length - i)).join("")}</tbody></table>
<div id="none" class="empty"${rows.length ? " hidden" : ""}>${rows.length ? "Nothing matches this search." : "No registrations yet."}</div></div>
<p class="foot">Updated ${formatDate(now)}, ${formatTime(now)} (Pakistan time). Refresh the page to see new registrations. Screenshots are not checked automatically, so confirm the money in your account.</p>
<dialog id="dlg" aria-labelledby="who"><div class="top"><strong id="who"></strong><button type="button" class="btn" id="close">Close</button></div><img id="big" alt="Payment screenshot"></dialog>`,
    200,
    SCRIPT
  );
}
