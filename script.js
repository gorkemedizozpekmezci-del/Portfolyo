/* =========================================
   0. MERKEZİ SÖZLÜK (TR / EN)
========================================= */
const sozluk = {
    // Menü
    menu_hakkimda: { tr: "Hakkımda", en: "About" },
    menu_egitim: { tr: "Eğitim", en: "Education" },
    menu_yetenekler: { tr: "Yetenekler", en: "Skills" },
    menu_projeler: { tr: "Projeler", en: "Projects" },
    menu_iletisim: { tr: "İletişim", en: "Contact" },

    // Hero
    hero_durum: { tr: "Staj ve proje fırsatlarına açığım", en: "Open to internships and projects" },
    hero_rol: { tr: "Yazılım Mühendisliği Öğrencisi", en: "Software Engineering Student" },
    hero_ozet: {
        tr: "Yapay zekâ odaklı projeler ve akıllı sistemler geliştirmeye odaklanıyorum. Modern yapay zekâ araçlarını kullanarak süreçleri hızlandıran, verimli ve ölçeklenebilir çözümler tasarlıyorum. Sürekli gelişen bu alanda yeni teknolojileri yakından takip ediyor, fikirleri çalışan sistemlere dönüştürmekten keyif alıyorum. Amacım, yapay zekânın sunduğu imkânlarla gerçek problemlere değer katan yenilikçi ürünler ortaya koymak.",
        en: "I focus on building AI-driven projects and intelligent systems. Using modern AI tools, I design efficient, scalable solutions that speed up processes. I follow new technologies closely in this fast-moving field and enjoy turning ideas into working systems. My goal is to use what AI offers to create innovative products that add value to real problems."
    },
    hero_proje_buton: { tr: "Projelerimi Gör", en: "View Projects" },
    hero_cv_buton: { tr: "Özgeçmiş", en: "Resume" },
    hero_konum: { tr: "İstanbul · Samsun, Türkiye", en: "Istanbul · Samsun, Türkiye" },

    // Hakkımda
    hakkimda_baslik: { tr: "Hakkımda", en: "About Me" },
    hakkimda_metin1: {
        tr: "Samsun Üniversitesi Yazılım Mühendisliği 3. sınıf öğrencisiyim. Yapay zekâ ile birlikte projeler ve sistemler geliştiriyorum: görüntü işleme, dil modeli kullanan uygulamalar ve yapay zekâ araçlarının kullanabildiği yazılımlar. Siber güvenlikle de ilgileniyorum.",
        en: "I'm a 3rd-year Software Engineering student at Samsun University. I build projects and systems together with AI: image processing, apps that use language models, and software that AI tools can use. I'm also interested in cyber security."
    },
    hakkimda_metin2: {
        tr: "Python, C/C# ve JavaScript ile makine öğrenmesi, görüntü işleme, masaüstü araçları ve canlıya alınmış web uygulamaları geliştirdim. Projelerimi GitHub'da açık kaynak olarak yayımlıyor, fikirden çalışan ürüne kadar uçtan uca geliştirmeyi seviyorum. Staj ve ekip projelerinde sorumluluk almaya hazırım.",
        en: "Using Python, C/C# and JavaScript, I've built machine learning, image processing and desktop tools as well as deployed web applications. I publish my projects as open source on GitHub and enjoy building end to end, from idea to working product. I'm ready to take responsibility in internships and team projects."
    },
    stat_sinif: { tr: "sınıf · Yazılım Müh.", en: "year · Software Eng." },
    stat_proje: { tr: "proje", en: "projects" },
    stat_dil: { tr: "programlama dili", en: "programming languages" },
    alan_siber: { tr: "Siber Güvenlik", en: "Cyber Security" },
    alan_ml: { tr: "Makine Öğrenmesi", en: "Machine Learning" },
    alan_goruntu: { tr: "Görüntü İşleme", en: "Image Processing" },
    alan_web: { tr: "Web Geliştirme", en: "Web Development" },
    alan_veri: { tr: "Veri Yapıları", en: "Data Structures" },
    alan_test: { tr: "Yazılım Testi", en: "Software Testing" },
    alan_tersine: { tr: "Tersine Mühendislik", en: "Reverse Engineering" },

    // Eğitim
    egitim_baslik: { tr: "Eğitim & Aktiviteler", en: "Education & Activities" },
    uni_isim: { tr: "Samsun Üniversitesi", en: "Samsun University" },
    uni_tarih: { tr: "2024 – Devam ediyor", en: "2024 – Present" },
    uni_bolum: { tr: "Yazılım Mühendisliği · Lisans, 3. sınıf", en: "Software Engineering · B.Sc., 3rd year" },
    ders_1: { tr: "Algoritmalar ve Veri Yapıları", en: "Algorithms & Data Structures" },
    ders_2: { tr: "Nesne Yönelimli Programlama", en: "Object-Oriented Programming" },
    ders_3: { tr: "Yazılım Tasarımı ve Modelleme", en: "Software Design & Modeling" },
    ders_4: { tr: "Sayısal Görüntü İşleme", en: "Digital Image Processing" },
    ders_5: { tr: "Yazılım Gerçekleme ve Test", en: "Software Implementation & Testing" },
    lise_isim: { tr: "Bahçelievler Anadolu Lisesi", en: "Bahçelievler Anatolian High School" },
    kulup_baslik: { tr: "Takım & Kulüpler", en: "Team & Clubs" },
    kulup_ikarus: { tr: "İkarus AR-GE Takımı (TEKNOFEST)", en: "İkarus R&D Team (TEKNOFEST)" },
    kulup_uye: { tr: "Üye", en: "Member" },
    kulup_siber: { tr: "SAMÜ Siber Güvenlik Kulübü", en: "SAMÜ Cyber Security Club" },
    kulup_siber_tarih: { tr: "2026 – Devam ediyor", en: "2026 – Present" },
    kulup_muzik: { tr: "SAMÜ Müzik Kulübü", en: "SAMÜ Music Club" },
    diller_baslik: { tr: "Diller", en: "Languages" },
    dil_tr: { tr: "Türkçe", en: "Turkish" },
    dil_tr_seviye: { tr: "Ana dil", en: "Native" },
    dil_en: { tr: "İngilizce", en: "English" },

    // Yetenekler
    yetenekler_baslik: { tr: "Teknik Beceriler", en: "Technical Skills" },
    yetenek_programlama: { tr: "Programlama", en: "Programming" },
    yetenek_arac: { tr: "Kütüphane & Araçlar", en: "Libraries & Tools" },
    yetenek_alan: { tr: "Alanlar", en: "Fields" },
    yetenek_yetkinlik: { tr: "Yetkinlikler", en: "Soft Skills" },
    yetkinlik_1: { tr: "Ekip çalışması", en: "Teamwork" },
    yetkinlik_2: { tr: "İletişim", en: "Communication" },
    yetkinlik_3: { tr: "Analitik düşünme", en: "Analytical thinking" },
    yetkinlik_4: { tr: "Hızlı öğrenme", en: "Fast learning" },

    // Projeler
    projeler_baslik: { tr: "Öne Çıkan Projeler", en: "Featured Projects" },
    btn_kod: { tr: "Kaynak kod", en: "Source code" },

    p_iha_baslik: { tr: "Küçük İHA Tespiti", en: "Small Drone Detection" },
    p_iha_alt: { tr: "Gökyüzündeki küçük drone'ları bulan görüntü işleme sistemi", en: "Image processing system that finds small drones in the sky" },
    p_iha_1: { tr: "Klasik görüntü işleme aday bölgeleri buluyor, hafif bir sinir ağı bunları drone, kuş veya arka plan olarak ayırıyor.", en: "Classical image processing finds candidate regions; a lightweight neural network labels them as drone, bird or background." },
    p_iha_2: { tr: "Ekran kartı gerekmiyor: işlemcide 640×480 çözünürlükte saniyede 48 kare işliyor.", en: "No graphics card needed: it processes 48 frames per second at 640×480 on a CPU." },
    p_iha_3: { tr: "Model 0,59 MB, drone sınıfında F1 değeri 0,905. Aynı veriyle eğittiğim YOLO11n'den yaklaşık 9 kat küçük; tespit doğruluğunda YOLO11n önde.", en: "The model is 0.59 MB with an F1 of 0.905 for drones. It is about 9 times smaller than the YOLO11n I trained on the same data; YOLO11n leads in detection accuracy." },
    p_niyet_baslik: { tr: "Niyet Tuvali", en: "Niyet Tuvali" },
    p_niyet_alt: { tr: "İsteğe göre şekillenen sayfa", en: "A page shaped by what you ask for" },
    p_niyet_1: { tr: "İsteğini yazıyorsun, dil modeli 7 hazır bileşenden uygun olanı seçip dolduruyor: geri sayım, grafik, hava durumu, yapılacaklar...", en: "You type a request; the language model picks and fills one of 7 ready-made components: countdown, chart, weather, to-do list..." },
    p_niyet_2: { tr: "Model HTML veya kod üretmiyor, şemaya uymayan çıktı reddediliyor; her değişiklik onayınla kaydediliyor.", en: "The model never writes HTML or code, output that breaks the schema is rejected, and every change is saved only with your approval." },
    p_niyet_3: { tr: "10 isteklik test setinde 10/10 doğru sonuç.", en: "10 out of 10 correct on a 10-request test set." },
    p_kalem_alt: { tr: "Serbest çalışanlar için teklif, maliyet ve teslimat planlayıcı", en: "Quote, cost and delivery planner for freelancers" },
    p_kalem_1: { tr: "PDF teklif hazırlıyor; hesap ve sunucu gerektirmiyor, veriler tarayıcıda kalıyor.", en: "Creates PDF quotes with no account or server; the data stays in the browser." },
    p_kalem_2: { tr: "Maliyet ve kâr bilgisi müşteriye giden belgeye hiç aktarılmıyor.", en: "Costs and margins never reach the document sent to the client." },
    p_kalem_3: { tr: "Testler her değişiklikte Chrome, Edge, Firefox ve WebKit üzerinde otomatik çalışıyor.", en: "Tests run automatically on Chrome, Edge, Firefox and WebKit with every change." },
    p_anova_alt: { tr: "G*Power'ın tek yönlü ANOVA hesabının sıfırdan yazılmış hâli", en: "G*Power's one-way ANOVA calculation, rewritten from scratch" },
    p_anova_1: { tr: "Kaynak kodu olmayan hesap motorunu Ghidra ile inceledim, her kuralı programdaki yerini göstererek belgeledim.", en: "I analyzed the closed-source engine with Ghidra and documented every rule with its location in the program." },
    p_anova_2: { tr: "Orijinal programla karşılaştırdığım 245 çıktı alanının tümü eşleşti.", en: "All 245 output fields I compared with the original program matched." },
    p_anova_3: { tr: "Komut satırından ve MCP sunucusu olarak çalışıyor; yapay zekâ araçları aynı motoru doğrudan kullanabiliyor.", en: "Runs from the command line and as an MCP server, so AI tools can use the same engine directly." },
    p_bilet_alt: { tr: "Etkinlik bilet satış sitesi", en: "Event ticketing website" },
    p_bilet_1: { tr: "Misafir, üye, VIP, editör ve yönetici rolleri; VIP ön satış ve kupon kuralları.", en: "Guest, member, VIP, editor and admin roles; VIP presale and coupon rules." },
    p_bilet_2: { tr: "Satın alma tek bir veritabanı işlemi içinde yapılıyor, kontenjan aşılmıyor.", en: "Checkout runs in a single database transaction, so events never oversell." },
    p_bilet_3: { tr: "Salon planından koltuk seçimi, QR kodlu PDF bilet, bekleme listesi ve yönetim paneli.", en: "Seat selection from a venue map, PDF tickets with QR codes, a waitlist and an admin panel." },
    p_kavira_alt: { tr: "Mobilya atölyeleri için maliyet ve kesim planı. Bir arkadaşımla yürüttüğümüz yan proje.", en: "Costing and cutting plans for furniture workshops. A side project I run with a friend." },
    p_kavira_1: { tr: "Ölçüsü girilen 41 modeli parçalarına ayırıyor, maliyeti kalem kalem çıkarıyor.", en: "Breaks 41 models into parts from the entered dimensions and itemizes the cost." },
    p_kavira_2: { tr: "Parçaları gerçek plaka ölçüsüne yerleştiriyor; kesim planı, fire ve aksesuar listesi otomatik çıkıyor.", en: "Places the parts on real sheet sizes; cutting plan, waste and hardware list are generated automatically." },
    p_kavira_3: { tr: "3D önizleme ve müşteriye gönderilebilen teklif çıktısı var.", en: "Includes a 3D preview and customer-ready quotes." },
    p_reflog: { tr: "Git kazası yaşayan öğrenciye doğru kurtarma videosunu bulan soru yönlendirici. 35 soruluk testte doğruluk %91,4.", en: "A question router that finds the right recovery clip for students after a Git accident. 91.4% accuracy on a 35-question test." },
    p_se: { tr: "Yazılım mühendisliğini oynayarak öğreten kitap; yapay zekâ öğretmeni cevabı söylemiyor, soru soruyor.", en: "A book that teaches software engineering through play; its AI tutor asks questions instead of giving answers." },
    p_yaninda: { tr: "Yaşlı ebeveynler ve aileleri için dolandırıcılık uyarısı, deprem modu ve Türkçe sesli asistan.", en: "Scam warnings, an earthquake mode and a Turkish voice assistant for elderly parents and their families." },
    p_ceviri: { tr: "Ekrandan seçilen bölgeyi okuyup çeviren ve seslendiren masaüstü aracı; internetsiz de çalışıyor.", en: "Desktop tool that reads, translates and speaks a selected screen region; it also works offline." },
    btn_demo: { tr: "Canlı demo", en: "Live demo" },
    p_yaninda_baslik: { tr: "Yanında", en: "Yanında" },
    p_ceviri_baslik: { tr: "Ekran Çeviri Asistanı", en: "Screen Translation Assistant" },
    p_kavira_baslik: { tr: "Kavira Mobilya", en: "Kavira Mobilya" },
    p_kavira_etiket: { tr: "Canlı ürün", en: "Live product" },
    tag_maliyet: { tr: "Maliyet hesabı", en: "Cost calculation" },
    tag_kesim: { tr: "Kesim optimizasyonu", en: "Cut optimization" },
    tag_3d: { tr: "3D önizleme", en: "3D preview" },
    btn_site: { tr: "Siteyi ziyaret et", en: "Visit website" },

    diger_baslik: { tr: "Diğer Projeler", en: "Other Projects" },
    btn_tum_projeler: { tr: "Tüm projeler GitHub'da", en: "All projects on GitHub" },

    // İletişim
    iletisim_baslik: { tr: "İletişim", en: "Contact" },
    iletisim_cta1: { tr: "Birlikte bir şeyler", en: "Let's build" },
    iletisim_cta2: { tr: "üretelim", en: "something" },
    iletisim_metin: {
        tr: "Staj, ekip projesi ya da sadece tanışmak için yazabilirsiniz. En kısa sürede dönüş yaparım.",
        en: "Reach out about internships, team projects or just to say hi. I'll get back to you as soon as possible."
    },
    iletisim_eposta: { tr: "E-posta", en: "Email" },
    form_isim: { tr: "İsim Soyisim", en: "Full name" },
    form_eposta: { tr: "E-posta adresiniz", en: "Your email" },
    form_konu: { tr: "Konu", en: "Subject" },
    form_mesaj: { tr: "Mesajınız...", en: "Your message..." },
    form_gonder: { tr: "Mesaj Gönder", en: "Send Message" },

    // Modal
    modal_cv_baslik: { tr: "Özgeçmişim", en: "My Resume" },
    modal_indir_buton: { tr: "İndir", en: "Download" }
};

// Hero'da dönen ilgi alanları
const roller = {
    tr: ["Yapay Zekâ", "Görüntü İşleme", "Web Geliştirme", "Siber Güvenlik"],
    en: ["Artificial Intelligence", "Image Processing", "Web Development", "Cyber Security"]
};

// Tarayıcı depolaması (gizli sekmede hata verebilir, bu yüzden try/catch)
const depo = {
    al(anahtar) { try { return localStorage.getItem(anahtar); } catch (e) { return null; } },
    yaz(anahtar, deger) { try { localStorage.setItem(anahtar, deger); } catch (e) {} }
};

const htmlEl = document.documentElement;
const hareketAzalt = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* =========================================
   1. TEMA DEĞİŞTİRME
========================================= */
const themeBtn = document.getElementById('theme-btn');

function temaUygula(tema) {
    htmlEl.setAttribute('data-theme', tema);
    themeBtn.innerHTML = tema === 'dark' ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
}
temaUygula(htmlEl.getAttribute('data-theme') || 'dark');

themeBtn.addEventListener('click', () => {
    const yeni = htmlEl.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    temaUygula(yeni);
    depo.yaz('theme', yeni);
});

/* =========================================
   2. DİL DEĞİŞTİRME
========================================= */
const langBtn = document.getElementById('lang-btn');
let currentLang = depo.al('lang') === 'en' ? 'en' : 'tr';

function dilUygula(dil) {
    currentLang = dil;
    htmlEl.setAttribute('lang', dil);
    langBtn.textContent = dil === 'tr' ? 'EN' : 'TR';

    document.querySelectorAll('.lang-text').forEach(el => {
        const metin = sozluk[el.dataset.key];
        if (metin) el.textContent = metin[dil];
    });
    document.querySelectorAll('.lang-placeholder').forEach(el => {
        const metin = sozluk[el.dataset.key];
        if (metin) el.setAttribute('placeholder', metin[dil]);
    });
}
if (currentLang === 'en') dilUygula('en');

langBtn.addEventListener('click', () => {
    const yeni = currentLang === 'tr' ? 'en' : 'tr';
    dilUygula(yeni);
    depo.yaz('lang', yeni);
});

/* =========================================
   3. DAKTİLO EFEKTİ (dönen ilgi alanları)
========================================= */
(function daktilo() {
    const hedef = document.getElementById('typed-text');
    if (!hedef) return;

    if (hareketAzalt) {
        hedef.textContent = roller[currentLang][0];
        return;
    }

    let rolNo = 0, harf = 0, siliniyor = false;
    function adim() {
        const kelime = roller[currentLang][rolNo % roller[currentLang].length];
        harf += siliniyor ? -1 : 1;
        hedef.textContent = kelime.slice(0, harf);

        let bekle = siliniyor ? 45 : 90;
        if (!siliniyor && harf === kelime.length) { bekle = 1600; siliniyor = true; }
        else if (siliniyor && harf === 0) { siliniyor = false; rolNo++; bekle = 300; }
        setTimeout(adim, bekle);
    }
    adim();
})();

/* =========================================
   4. NAVBAR: MOBİL MENÜ, KAYDIRMA, AKTİF LİNK
========================================= */
const header = document.getElementById('site-header');
const menuBtn = document.getElementById('menu-btn');
const navLinks = document.getElementById('nav-links');

function menuKapat() {
    navLinks.classList.remove('open');
    header.classList.remove('menu-open');
    menuBtn.setAttribute('aria-expanded', 'false');
    menuBtn.innerHTML = '<i class="fas fa-bars"></i>';
}
menuBtn.addEventListener('click', () => {
    const acik = navLinks.classList.toggle('open');
    header.classList.toggle('menu-open', acik);
    menuBtn.setAttribute('aria-expanded', String(acik));
    menuBtn.innerHTML = acik ? '<i class="fas fa-xmark"></i>' : '<i class="fas fa-bars"></i>';
});
navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', menuKapat));

const scrollTopBtn = document.getElementById('scrollTopBtn');
function kaydirmaKontrol() {
    header.classList.toggle('scrolled', window.scrollY > 20);
    scrollTopBtn.classList.toggle('show', window.scrollY > 500);
}
window.addEventListener('scroll', kaydirmaKontrol, { passive: true });
kaydirmaKontrol();
scrollTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// Ekranda görünen bölümün menü linkini vurgula
const menuLinkleri = [...navLinks.querySelectorAll('a')];
const bolumGozlemci = new IntersectionObserver(girdiler => {
    girdiler.forEach(g => {
        if (g.isIntersecting) {
            menuLinkleri.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + g.target.id));
        }
    });
}, { rootMargin: '-45% 0px -50% 0px' });
document.querySelectorAll('main section[id]').forEach(s => bolumGozlemci.observe(s));

/* =========================================
   5. SİNEMATİK KARA DELİK (arka plan animasyonu)
========================================= */
function initProBlackhole() {
    const canvas = document.getElementById('blackhole-canvas');
    if (!canvas || hareketAzalt) return;

    const context = canvas.getContext('2d');
    const parent = canvas.parentElement;
    let cw, ch, centerx, centery, maxorbit;
    let stars = [];
    let isSucking = false;
    let gorunur = true;

    setInterval(() => { isSucking = !isSucking; }, 5000);

    function resizeCanvas() {
        cw = parent.clientWidth;
        ch = parent.clientHeight;
        // Masaüstünde kara delik sağda dursun, yazıların üstüne binmesin
        centerx = cw > 960 ? cw * 0.72 : cw / 2;
        centery = ch / 2;
        maxorbit = Math.max(cw, ch) / 1.2;

        const dpi = window.devicePixelRatio || 1;
        canvas.width = Math.ceil(cw * dpi);
        canvas.height = Math.ceil(ch * dpi);
        context.setTransform(dpi, 0, 0, dpi, 0, 0);   // ölçek her yeniden boyutlandırmada birikmesin
        stars.forEach(star => { star.prevX = null; star.prevY = null; });
    }

    class Star {
        constructor() { this.init(); }
        init() {
            this.baseRadius = Math.pow(Math.random(), 1.5) * maxorbit;
            this.currentRadius = this.baseRadius;
            this.angle = Math.random() * Math.PI * 2;
            this.speed = (Math.random() * 0.002 + 0.001) + (0.5 / (this.baseRadius + 100));
            this.prevX = null; this.prevY = null;
            this.opacityModifier = Math.random() * 0.6 + 0.4;
            this.vurgu = Math.random() < 0.18;   // yıldızların bir kısmı vurgu renginde
        }
        update() {
            this.angle += this.speed;
            const targetRadius = isSucking ? (Math.random() * 20 + 5) : this.baseRadius;
            const ease = isSucking ? 0.05 : 0.03;
            this.currentRadius += (targetRadius - this.currentRadius) * ease;
            this.x = centerx + Math.cos(this.angle) * this.currentRadius;
            this.y = centery + Math.sin(this.angle) * this.currentRadius;
        }
        draw(isDark) {
            if (this.prevX === null) { this.prevX = this.x; this.prevY = this.y; return; }
            const opacity = Math.max(0.1, (1 - this.currentRadius / maxorbit) * this.opacityModifier);
            context.beginPath();
            context.strokeStyle = this.vurgu
                ? `rgba(${isDark ? '212, 255, 58' : '101, 163, 13'}, ${opacity})`
                : (isDark ? `rgba(228, 228, 231, ${opacity})` : `rgba(11, 11, 12, ${opacity})`);
            context.lineWidth = 0.9;
            context.moveTo(this.prevX, this.prevY);
            context.lineTo(this.x, this.y);
            context.stroke();
            this.prevX = this.x; this.prevY = this.y;
        }
    }

    function createStars() {
        // Telefonlarda daha az yıldız: animasyon akıcı kalsın, pil bitmesin
        const adet = window.innerWidth < 768 ? 1200 : 2600;
        stars = [];
        for (let i = 0; i < adet; i++) stars.push(new Star());
    }

    function loop() {
        if (gorunur) {
            const isDark = htmlEl.getAttribute('data-theme') === 'dark';
            context.fillStyle = isDark ? 'rgba(9, 9, 11, 0.22)' : 'rgba(244, 244, 239, 0.22)';
            context.fillRect(0, 0, cw, ch);
            for (let i = 0; i < stars.length; i++) { stars[i].update(); stars[i].draw(isDark); }
        }
        requestAnimationFrame(loop);
    }

    // Hero ekrandan çıkınca çizimi durdur (gereksiz işlemci kullanımını önler)
    new IntersectionObserver(g => { gorunur = g[0].isIntersecting; }).observe(parent);

    resizeCanvas(); createStars(); loop();
    window.addEventListener('resize', resizeCanvas);
}
window.addEventListener('DOMContentLoaded', initProBlackhole);

/* =========================================
   6. CV ÖNİZLEME PENCERESİ
========================================= */
const cvModal = document.getElementById('cv-modal');
document.getElementById('open-cv-btn').addEventListener('click', e => {
    e.preventDefault();
    cvModal.classList.add('open');
});
function cvKapat() { cvModal.classList.remove('open'); }
document.querySelector('.close-cv-btn').addEventListener('click', cvKapat);
cvModal.addEventListener('click', e => { if (e.target === cvModal) cvKapat(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') { cvKapat(); menuKapat(); } });

/* =========================================
   7. KAYDIRDIKÇA BELİRME
========================================= */
const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.12, rootMargin: '0px 0px -50px 0px' });
document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

/* =========================================
   8. KARTLARDA FAREYİ TAKİP EDEN IŞIK
========================================= */
if (!hareketAzalt && window.matchMedia('(hover: hover)').matches) {
    document.querySelectorAll('.card').forEach(kart => {
        kart.addEventListener('pointermove', e => {
            const r = kart.getBoundingClientRect();
            kart.style.setProperty('--mx', (e.clientX - r.left) + 'px');
            kart.style.setProperty('--my', (e.clientY - r.top) + 'px');
        });
    });
}

/* =========================================
   9. FOOTER YILI
========================================= */
document.getElementById('year').textContent = new Date().getFullYear();
