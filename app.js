// Form endpoint: Web3Forms veya Formspree URL'si girildiğinde POST atar;
// boş bırakıldığında localStorage fallback ile kırılmadan çalışır.
const FORM_ENDPOINT = "https://api.web3forms.com/submit";
const WEB3FORMS_ACCESS_KEY = "1d60e1f8-d3ce-4fe7-942a-36903ac8005f";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const PRODUCTS = {
  spigen: {
    title: "Spigen 45W USB-C Hızlı Şarj Aleti + Örgü Kablo",
    stats: "Hepsiburada · 4,7 ★ · 8.650 Değerlendirme (739 adet 1–3★)",
    sampleLabel: "İncelenen 70 adet 1–3★ yorumda",
    aiGap:
      "Hepsiburada ürün sayfasında platformun kendi \"Değerlendirme Özeti\" bulunmamaktadır. 4,7 puan ve 7.429 adet 5★ ilk bakışta sorunsuz görünse de 1–3★ yorumlarda ciddi donanım arızası ve kablo kusuru gizlidir.",
    defects: [
      {
        name: "Adaptörün Kısa Sürede Bozulması / Yanması",
        count: "33 / 70",
        pct: 47.1,
        quote: "“Daha ikinci hafta olmadan şarj aleti bozuldu. Lambası yanmamaya başladı...” (1★)"
      },
      {
        name: "Kablo Sorunu (Sararma, Kararma/Erime, Temassızlık)",
        count: "26 / 70",
        pct: 37.1,
        quote: "“E-Mark Chip bulunan kablo uçlarındaki kısımların etrafı sarardı. Sıcaklıktan oluyor...” (2★)"
      },
      {
        name: "Prizde Kıvılcım, Cızırtı / Ses ve Aşırı Isınma",
        count: "20 / 70",
        pct: 28.6,
        quote: "“Hangi prize takarsam takayım elektriklenme oluyor patlamalı ses ve kıvılcım çıkarıyor...” (1★)"
      },
      {
        name: "Garanti / Teknik Servis ve İade Mağduriyeti",
        count: "16 / 70",
        pct: 22.9,
        quote: "“Kablo bozuldu ve attım deyince cihaz garantisi veremeyeceklerini söylediler.” (1★)"
      },
      {
        name: "Hızlı Şarj / Watt Performansının Bekleneni Vermemesi",
        count: "14 / 70",
        pct: 20.0,
        quote: "“Ürün 45 watt yazıyor ancak 38,5 watt yapıyor... Mi Turbo desteklemiyor.” (3★)"
      }
    ],
    qcList: [
      "Adaptör Termik & Ömür Testi (%47,1): 45W tam yük altında min. 24 saat termal stres testi (burn-in).",
      "Kablo Uç & E-Mark Isı Koruması (%37,1): Yüksek ısıya dayanıklı TPE/silikon yalıtım ve sağlam soket tutuşu.",
      "Bobin Sesi & Priz Kıvılcım Kontrolü (%28,6): AC fiş pinlerinde temas arkı ve bobin vızıltısı testi.",
      "Protokol & Watt Şeffaflığı (%20,0): Mi Turbo / PPS / PD uyumluluğu ve gerçek amper/voltaj bilgisi.",
      "Garanti & Paketleme Netliği (%22,9): Adaptör ve kablo garanti süreçlerinin bağımsız tanımlanması."
    ],
    whatsappText: `Merhaba, yeni parti 45W GaN adaptör + kablo üretimi öncesi rakip şikayetlerinden çıkardığımız zorunlu kalite kontrol maddeleri:
1. Adaptör Termik & Ömür Testi (%47,1 şikayet): İlk 2–6 ayda sigorta/entegre yanmasına karşı 45W tam yük altında minimum 24 saat sürekli termal stres testi (burn-in) uygulanacak.
2. Kablo Uç & E-Mark Isı Koruması (%37,1 şikayet): Type-C uç plastiklerinde ısı kaynaklı sararma/erimeye karşı yüksek ısıya dayanıklı TPE/silikon yalıtım ve sağlam soket tutuşu kullanılacak.
3. Bobin Sesi & Priz Kıvılcım Kontrolü (%28,6 şikayet): AC fiş pinlerinde temas arkını önleyen tolerans kontrolü ve bobin vızıltısı (coil whine) akustik testi yapılacak.
4. Protokol & Watt Şeffaflığı (%20,0 şikayet): İlan görselinde ve kutuda Xiaomi Mi Turbo / Samsung PPS / Apple PD uyumluluğu ve gerçek amper/voltaj değerleri (ör. 11V/3.5A vs 9V/5A) net belirtilecek.
5. Garanti & Paketleme Netliği (%22,9 şikayet): Adaptör ve kablo seri/garanti süreçleri birbirinden bağımsız tanımlanacak; kutu içeriği eksik/karma gönderilmeyecek.`
  },
  framgan: {
    title: "Framgan Y2K Beyaz Baskılı Oversize T-Shirt",
    stats: "Trendyol · 3,7 ★ · 1.209 Değerlendirme / 552 Yorum",
    sampleLabel: "İncelenen 80 adet 1–3★ yorumda",
    aiGap:
      "Trendyol'un kendi AI özeti kumaş ve baskı kalitesini övüp iç göstermeyi yumuşatıyor. Oysa 1–3★ yorumlarda %38,8 kumaş inceliği/iç gösterme, %37,5 kalıp tutarsızlığı ve %13,8 baskı solması/hatalı İngilizce metin öne çıkıyor.",
    defects: [
      {
        name: "Kumaş İnceliği ve İç Gösterme",
        count: "31 / 80",
        pct: 38.8,
        quote: "“Aşırı ince içinizi baya gösteriyo... kumaşı felaket ince” (3★)"
      },
      {
        name: "Kalıp Tutarsızlığı & Boy/Orantı Sorunu (Yanlış Etiket)",
        count: "30 / 80",
        pct: 37.5,
        quote: "“M-L diye istedim... etikette de direkt L yazıyor” / “Üstü geniş altı dar” (3★)"
      },
      {
        name: "Baskı Kalitesi / Küçüklüğü / Solma & Yazım Hatası",
        count: "11 / 80",
        pct: 13.8,
        quote: "“İlk yıkamada bile baskısı soluklaştı” / “İngilizce kelimeleri bilen birine yazdırın” (2–3★)"
      },
      {
        name: "Dikiş Sökülmesi, Yırtık, Renk Farkı ve Koku",
        count: "7 / 80",
        pct: 8.8,
        quote: "“Aldığım ürünün bir kolu krem renginde diğer kolu da beyaz renginde” (1★)"
      },
      {
        name: "Kargo / Paketleme Özensizliği",
        count: "3 / 80",
        pct: 3.8,
        quote: "“Özensiz kargo.” (1★)"
      }
    ],
    qcList: [
      "Kumaş Gramajı Artışı (%38,8): Beyazda iç göstermeyi kesmek için min. 200–220 GSM %100 pamuk süprem.",
      "Kalıp Standardı & Etiket Doğrulama (%37,5): Alt/kalça daralmayan standart oversize ölçü ve tekil beden etiketi.",
      "Baskı Dayanımı & Metin Onayı (%13,8): 40°C yıkama testi ve üretim öncesi İngilizce metin kontrolü.",
      "Lot Renk Uyumu & Dikiş Temizliği (%8,8): Aynı boya lotundan kesim, ip/yırtık/koku AQL kontrolü."
    ],
    whatsappText: `Merhaba, beyaz oversize tişört üretimi öncesi rakip iade/şikayetlerinden çıkardığımız zorunlu kalite kontrol maddeleri:
1. Kumaş Gramajı Artışı (%38,8 şikayet): Beyaz renkte iç göstermeyi kesmek için ince penye yerine minimum 200–220 GSM %100 pamuk süprem kumaş kullanılacak.
2. Kalıp Standardı & Etiket Doğrulama (%37,5 şikayet): Göğüs/boy/basen oranları standart oversize tabloya sabitlenecek (alt/kalça kısmı daralmayacak); çift beden (S/M, M/L) yerine tekil beden etiketi ve dikim sonrası ölçü kontrolü yapılacak.
3. Baskı Dayanımı & Metin Onayı (%13,8 şikayet): İlk 1–2 yıkamada solma/soyulmaya karşı DTF/emprime yıkama testi (40°C) yapılacak; tüm İngilizce baskı metinleri seri üretim öncesi yazılı onaydan geçecek.
4. Lot Renk Uyumu & Dikiş Temizliği (%8,8 şikayet): Aynı üründe kol/gövde kumaşları aynı boya lotundan kesilecek; paketleme öncesi ip temizliği, koku ve yırtık kontrolü (AQL) zorunlu olacak.`
  }
};

function escapeHtml(text) {
  return String(text)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function renderCaseCard(productKey) {
  const product = PRODUCTS[productKey];
  const container = document.getElementById("case-card-body");
  if (!product || !container) return;

  const defectsHtml = product.defects
    .map(
      (d) => `
      <div class="defect-item">
        <div class="defect-head">
          <span class="defect-name">${escapeHtml(d.name)}</span>
          <span class="defect-pct">%${d.pct.toFixed(1).replace(".", ",")} (${escapeHtml(d.count)})</span>
        </div>
        <div class="bar-track" aria-hidden="true">
          <div class="bar-fill" style="width: ${Math.min(100, d.pct)}%"></div>
        </div>
        <p class="defect-quote">${escapeHtml(d.quote)}</p>
      </div>`
    )
    .join("");

  const qcHtml = product.qcList.map((item) => `<li>${escapeHtml(item)}</li>`).join("");

  container.innerHTML = `
    <div class="case-meta">
      <div>
        <h3 class="case-title">${escapeHtml(product.title)}</h3>
        <div class="case-stats">${escapeHtml(product.stats)}</div>
      </div>
      <span class="sample-badge">${escapeHtml(product.sampleLabel)}</span>
    </div>
    <div class="ai-gap-box">
      <strong>Platform Özeti Farkı:</strong> ${escapeHtml(product.aiGap)}
    </div>
    <div class="defect-list">${defectsHtml}</div>
    <div class="qc-box">
      <div class="qc-header">
        <h4>Tedarikçi QC Kontrol Listesi</h4>
        <button type="button" class="btn btn-aloe-pill btn-sm" id="copy-qc-btn">
          WhatsApp QC Mesajını Kopyala
        </button>
      </div>
      <ul class="qc-list">${qcHtml}</ul>
    </div>
  `;

  const copyBtn = document.getElementById("copy-qc-btn");
  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(product.whatsappText);
        copyBtn.textContent = "Kopyalandı ✓";
        setTimeout(() => {
          copyBtn.textContent = "WhatsApp QC Mesajını Kopyala";
        }, 2000);
      } catch {
        copyBtn.textContent = "Kopyalanamadı";
      }
    });
  }
}

function safeSaveEvent(record) {
  try {
    const existing = JSON.parse(localStorage.getItem("rakip_analiz_events") || "[]");
    existing.push(record);
    localStorage.setItem("rakip_analiz_events", JSON.stringify(existing));
  } catch {
    // Gizli sekme veya depolama kısıtlamasında akışı bozma
  }
}

function isValidMarketplaceUrl(rawUrl) {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
      return false;
    }
    const host = parsed.hostname.toLowerCase();
    return (
      host === "trendyol.com" ||
      host.endsWith(".trendyol.com") ||
      host === "hepsiburada.com" ||
      host.endsWith(".hepsiburada.com") ||
      host === "ty.gl" ||
      host === "app.hb.biz"
    );
  } catch {
    return false;
  }
}

const ATTRIBUTION_KEY = "rakip_analiz_attribution";
const UTM_PARAMS = ["utm_source", "utm_medium", "utm_campaign", "utm_content"];

function captureAttribution() {
  const fallback = { referrer: document.referrer || "direct" };
  try {
    const params = new URLSearchParams(window.location.search);
    const utms = {};
    let hasUtm = false;
    UTM_PARAMS.forEach((key) => {
      const val = params.get(key);
      if (val) {
        utms[key] = val;
        hasUtm = true;
      }
    });

    const existingRaw = sessionStorage.getItem(ATTRIBUTION_KEY);
    if (hasUtm) {
      const next = { ...utms, referrer: document.referrer || "direct" };
      sessionStorage.setItem(ATTRIBUTION_KEY, JSON.stringify(next));
      return next;
    }
    if (existingRaw) {
      return JSON.parse(existingRaw);
    }
    sessionStorage.setItem(ATTRIBUTION_KEY, JSON.stringify(fallback));
    return fallback;
  } catch {
    return fallback;
  }
}

function getAttribution() {
  try {
    const raw = sessionStorage.getItem(ATTRIBUTION_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return { ...parsed, referrer: parsed.referrer || document.referrer || "direct" };
    }
  } catch {
    // Depolama erişimi yoksa fallback dön
  }
  return { referrer: document.referrer || "direct" };
}

async function submitSubmission(payload) {
  const record = {
    ...getAttribution(),
    ...payload,
    timestamp: new Date().toISOString()
  };
  if (WEB3FORMS_ACCESS_KEY) {
    record.access_key = WEB3FORMS_ACCESS_KEY;
    record.from_name = "Rakip Analiz Landing";
    record.subject =
      payload.type === "waitlist"
        ? "Rakip Analiz — Yeni 3 Ücretsiz Analiz Kaydı"
        : payload.type === "intent"
          ? "Rakip Analiz — 349 TL Pro Ön Sıra Kaydı"
          : "Rakip Analiz — 349 TL Pro Buton Tıklaması";
  }
  safeSaveEvent(record);

  if (!FORM_ENDPOINT) {
    return { ok: true, mode: "local" };
  }

  const res = await fetch(FORM_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify(record)
  });
  if (!res.ok) {
    throw new Error("HTTP " + res.status);
  }
  const data = await res.json().catch(() => null);
  if (data && data.success === false) {
    throw new Error(data.message || "Form submission failed");
  }
  return { ok: true, mode: "remote" };
}

function initTabs() {
  const tabs = document.querySelectorAll(".case-tab");
  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      tabs.forEach((t) => {
        t.classList.remove("is-active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("is-active");
      tab.setAttribute("aria-selected", "true");
      renderCaseCard(tab.dataset.productId);
    });
  });
  renderCaseCard("spigen");
}

function initWaitlistForm() {
  const form = document.getElementById("waitlist-form");
  const statusEl = document.getElementById("waitlist-status");
  if (!form || !statusEl) return;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (form.elements.botcheck && form.elements.botcheck.checked) {
      form.reset();
      statusEl.textContent = "Kaydınız alındı ✓ Erken erişim açıldığında 3 ücretsiz analiziniz gönderilecek.";
      statusEl.className = "form-status is-success";
      return;
    }

    const email = document.getElementById("wl-email").value.trim();
    const productUrl = document.getElementById("wl-url").value.trim();
    const sellerType = document.getElementById("wl-seller-type").value;

    if (!EMAIL_REGEX.test(email)) {
      statusEl.textContent = "Lütfen geçerli bir e-posta adresi girin.";
      statusEl.className = "form-status is-error";
      return;
    }

    if (!isValidMarketplaceUrl(productUrl)) {
      statusEl.textContent =
        "Lütfen geçerli bir Trendyol veya Hepsiburada ürün linki girin (http(s)://trendyol.com, hepsiburada.com, ty.gl veya app.hb.biz).";
      statusEl.className = "form-status is-error";
      return;
    }

    const submitBtn = form.querySelector('button[type="submit"]');
    const originalBtnText = submitBtn ? submitBtn.textContent : "";
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = "Gönderiliyor...";
    }

    try {
      await submitSubmission({ type: "waitlist", email, productUrl, sellerType });
      statusEl.textContent = "Kaydınız alındı ✓ Erken erişim açıldığında 3 ücretsiz analiziniz gönderilecek.";
      statusEl.className = "form-status is-success";
      form.reset();
    } catch {
      statusEl.textContent = "Gönderim sırasında bir hata oluştu, lütfen tekrar deneyin.";
      statusEl.className = "form-status is-error";
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = originalBtnText;
      }
    }
  });
}

function initIntentModal() {
  const modal = document.getElementById("intent-modal");
  const closeBtn = document.getElementById("modal-close");
  const openBtns = document.querySelectorAll("[data-open-intent-modal]");
  const intentForm = document.getElementById("intent-form");
  const intentStatus = document.getElementById("intent-status");
  if (!modal || !intentForm || !intentStatus) return;

  const openModal = async () => {
    modal.hidden = false;
    intentStatus.textContent = "";
    let alreadyClicked = false;
    try {
      alreadyClicked = sessionStorage.getItem("rakip_analiz_intent_clicked") === "1";
      if (!alreadyClicked) {
        sessionStorage.setItem("rakip_analiz_intent_clicked", "1");
      }
    } catch {
      // Depolama erişimi yoksa yine de tek seferlik gönderimi engelleme
    }
    if (!alreadyClicked) {
      try {
        await submitSubmission({ type: "intent_click", plan: "349_TL_30_Day_Pro" });
      } catch {
        // Ignore background tracking error
      }
    }
  };

  const closeModal = () => {
    modal.hidden = true;
  };

  openBtns.forEach((btn) => btn.addEventListener("click", openModal));
  if (closeBtn) closeBtn.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.hidden) {
      closeModal();
    }
  });

  intentForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (intentForm.elements.botcheck && intentForm.elements.botcheck.checked) {
      intentForm.reset();
      intentStatus.textContent =
        "Ön sıranız kaydedildi — kart bilgisi alınmadı, hiçbir ücret çekilmedi.";
      intentStatus.className = "form-status is-success";
      return;
    }

    const email = document.getElementById("intent-email").value.trim();
    if (email && !EMAIL_REGEX.test(email)) {
      intentStatus.textContent = "Lütfen geçerli bir e-posta adresi girin veya alanı boş bırakın.";
      intentStatus.className = "form-status is-error";
      return;
    }

    const submitBtn = intentForm.querySelector('button[type="submit"]');
    const originalBtnText = submitBtn ? submitBtn.textContent : "";
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = "Gönderiliyor...";
    }

    const payload = {
      type: "intent",
      plan: "349_TL_30_Day_Pro",
      contactStatus: email ? "eposta_birakildi" : "anonim_on_sira"
    };
    if (email) {
      payload.email = email;
    }

    try {
      await submitSubmission(payload);
      intentStatus.textContent =
        "Ön sıranız kaydedildi — kart bilgisi alınmadı, hiçbir ücret çekilmedi.";
      intentStatus.className = "form-status is-success";
      intentForm.reset();
    } catch {
      intentStatus.textContent = "Kayıt sırasında hata oluştu, lütfen tekrar deneyin.";
      intentStatus.className = "form-status is-error";
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = originalBtnText;
      }
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  captureAttribution();
  initTabs();
  initWaitlistForm();
  initIntentModal();
});
