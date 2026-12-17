# Rakip Analiz — Faz 1 (0 TL) Doğrulama Sayfası

Bu klasör, **Trendyol & Hepsiburada 1–3★ Kusur Analizi** için 0 TL bütçeli Faz 1 talep doğrulama (*landing page*) dosyalarını içerir (`index.html`, `styles.css`, `app.js`).

## 1. Ücretsiz Form Endpoint Bağlama (`Web3Forms` / `Formspree`)
`app.js` en üstündeki `FORM_ENDPOINT` (ve Web3Forms kullanıyorsanız `WEB3FORMS_ACCESS_KEY`) sabitini güncelleyin:
```js
const FORM_ENDPOINT = "https://api.web3forms.com/submit"; // veya Formspree URL
const WEB3FORMS_ACCESS_KEY = "YOUR_WEB3FORMS_ACCESS_KEY"; // Formspree için boş bırakın
```
- **Web3Forms:** `https://web3forms.com` üzerinden ücretsiz *Access Key* alıp `FORM_ENDPOINT = "https://api.web3forms.com/submit"` ve `WEB3FORMS_ACCESS_KEY` değerlerini girin (`app.js` otomatik olarak `access_key` alanını payload'a ekler).
- **Formspree:** `https://formspree.io` üzerinden ücretsiz form oluşturup `FORM_ENDPOINT = "https://formspree.io/f/<id>"` yazın (`WEB3FORMS_ACCESS_KEY` boş kalır).
- `FORM_ENDPOINT` boş bırakıldığında veriler `safeSaveEvent()` üzerinden tarayıcı `localStorage` (`rakip_analiz_events`) altında güvenle kaydedilir ve sayfa hatasız çalışır.

## 2. 0 TL Yayınlama (Cloudflare Pages veya Vercel)

### Cloudflare Pages (Önerilen — 0 TL)
1. Cloudflare Dashboard → **Workers & Pages** → **Create** → **Pages** → **Upload assets**.
2. `faz1-landing/` klasörünü sürükleyip bırakın ve **Deploy site** butonuna basın.

### Vercel (Alternatif — 0 TL)
```bash
cd faz1-landing
npx vercel --prod
```
*(Domain almadan `*.pages.dev` veya `*.vercel.app` alt alan adıyla 7 günlük Faz 1 testini başlatabilirsiniz.)*
