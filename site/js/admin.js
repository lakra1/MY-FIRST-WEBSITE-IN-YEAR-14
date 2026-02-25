document.addEventListener("DOMContentLoaded", () => {
  const out = document.getElementById("messages");
  const params = new URLSearchParams(location.search);
  const key = params.get("key");
  if (!key) {
    out.innerHTML =
      '<p style="color:var(--muted);padding:20px;text-align:center">❌ No admin key provided.<br><code style="background:rgba(0,0,0,0.3);padding:4px 8px;border-radius:4px;font-size:0.9rem">Add ?key=YOUR_KEY to the URL</code></p>';
    return;
  }

  async function load() {
    out.innerHTML =
      '<p style="color:var(--muted);padding:20px;text-align:center">⏳ Loading messages...</p>';
    try {
      const res = await fetch(
        "/api/admin/messages?key=" + encodeURIComponent(key),
      );
      if (!res.ok) {
        out.innerHTML =
          '<p style="color:salmon;padding:20px;text-align:center">❌ <strong>Auth failed.</strong><br><small>Check your ADMIN_KEY environment variable matches the key parameter.</small></p>';
        return;
      }
      const msgs = await res.json();
      if (!msgs.length) {
        out.innerHTML =
          '<p style="color:var(--muted);padding:20px;text-align:center">📭 No messages yet. When visitors use your contact form, they\'ll appear here.</p>';
        return;
      }
      out.innerHTML = `<p style="color:var(--accent);font-weight:600;margin-bottom:16px">✉️ ${msgs.length} message${msgs.length !== 1 ? "s" : ""}</p>`;
      msgs.forEach((m) => {
        const el = document.createElement("div");
        el.className = "card";
        const date = new Date(m.createdAt).toLocaleString();
        const readStatus = m.read ? "✅ Read" : "🆕 Unread";
        el.innerHTML = `<div style="display:flex;justify-content:space-between;align-items:start;margin-bottom:10px">
          <div>
            <h4 style="margin:0">${escapeHtml(m.name)}</h4>
            <small style="color:var(--muted)">${date}</small>
          </div>
          <small style="color:${m.read ? "var(--muted)" : "var(--accent)"}; font-weight:600">${readStatus}</small>
        </div>
          <p style="white-space:pre-wrap;margin:10px 0;line-height:1.6">${escapeHtml(m.message)}</p>
          <p style="color:var(--muted);margin:8px 0"><strong>From:</strong> <a href="mailto:${escapeHtml(m.email)}" style="color:var(--accent);text-decoration:none">${escapeHtml(m.email)}</a></p>
          <div style="display:flex;gap:8px;margin-top:12px">
            <button class="btn" data-id="${m.id}" style="font-size:0.9rem">Mark ${m.read ? "Unread" : "Read"}</button>
            <a class="btn btn-outline" href="mailto:${escapeHtml(m.email)}?subject=Re: Your message&body=Hi ${escapeHtml(m.name.split(" ")[0])},%0A%0AThanks for reaching out!" style="font-size:0.9rem">Reply via Email</a>
          </div>`;
        out.appendChild(el);
      });
      // hook mark read
      out.querySelectorAll("button[data-id]").forEach((b) => {
        b.addEventListener("click", async () => {
          b.textContent = "Updating...";
          b.disabled = true;
          const id = Number(b.dataset.id);
          try {
            await fetch("/api/admin/mark-read?key=" + encodeURIComponent(key), {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ id }),
            });
            load();
          } catch (err) {
            b.textContent = "Error — try again";
            b.disabled = false;
          }
        });
      });
    } catch (err) {
      out.innerHTML =
        '<p style="color:salmon;padding:20px;text-align:center">❌ Network error. Check server is running.</p>';
    }
  }
  load();

  function escapeHtml(s) {
    return String(s).replace(
      /[&<>"']/g,
      (c) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[c],
    );
  }
});
