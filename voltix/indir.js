// İndirme bağlantılarını yayındaki en güncel sürüme çevirir.
// Bilgi alınamazsa sayfadaki bağlantılar kalır; o sürüm kurulunca kendini günceller.
fetch('https://api.github.com/repos/mertyilgin37-art/voltix-releases/releases/latest')
  .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
  .then(({ tag_name, assets }) => {
    if (!assets.some((a) => a.name.endsWith('.exe'))) return
    for (const link of document.querySelectorAll('[data-dosya]')) {
      const file = assets.find((a) => a.name.endsWith(link.dataset.dosya))
      if (file) link.href = file.browser_download_url
    }
    document.getElementById('surum').textContent = tag_name.replace(/^v/, '')
  })
  .catch(() => {})
