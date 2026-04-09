# 🔮 Falcim

Geleceğiniz fincanınızda saklı. Kadim bilgeliğe ulaşmak için rehberinizi takip edin. Falcim, yapay zeka destekli, modern bir arayüze sahip olan birinci sınıf bir kahve falı ve mistik enerji okuma web asistanıdır.

<img width="1902" height="905" alt="falcim_ui_1" src="https://github.com/user-attachments/assets/dbe16892-a1df-449b-aaf8-14a646fb5e73" />

<img width="1903" height="908" alt="falcim_ui_2" src="https://github.com/user-attachments/assets/08cdac65-5364-4587-9c9e-f5541194ad88" />


## ✨ Öne Çıkan Özellikler

- **🤖 Yapay Zeka (Gemini 1.5) Altyapısı**: Kullanıcının girdiği tasvirleri veya fincan fotoğraflarını güçlü Google Gemini Visiom ve AI modellerini kullanarak derinlemesine analiz eder.
- **📸 Doğrudan Fotoğraf Yükleme veya ✍️ Metin Tasviri**: Kullanıcılar isterlerse fincan içi fotoğraflarını yükleyebilir, isterlerse gördükleri sembolleri doğrudan kendi cümleleriyle aktarabilirler.
- **🎭 Ruh Hali Algılama**: Huzurlu, Heyecanlı, Karamsar gibi kullanıcının güncel aurasına ve enerjisine göre falın tonunu ve okuma şeklini özelleştirir.
- **🗃️ Arşiv & Geçmiş (History)**: Kaydedilen fallarınız geçmiş ekranınızda gözükebilir, "Devamını Oku" butonu özel bir modalda okumanızı sağlar. İstenildiği zaman zarif bir UI / UX ile silinebilir. (Sadece falın kendi sahibi ilgili faldaki işlemleri gerçekleştirebilir).
- **💎 Premium Kullanıcı Arayüzü (UI/UX)**: Glassmorphism efektleri, modern tipografi, göz okşayan renk geçişleri (gradient), `Tailwind CSS` micro-animations ve kusursuz mobil uyumluluk ile çok üst düzey premium bir deneyim sunar.
- **🔒 Güvenli Kullanıcı Doğrulaması**: JWT tabanlı (JSON Web Tokens) güvenli kimlik doğrulama sistemleriyle verileri güvende tutar.

## 🛠️ Teknoloji Yığını (Tech Stack)

Bu proje modern PERN tabanlı ve birbirinden mantıksal olarak ayrılmış iki modül üzerine inşa edilmiştir:

**Frontend (İstemci):**
- **React.js**: Kullanıcı arayüzü
- **Tailwind CSS**: Modern ve detaycı tasarım stili ve responsive arayüzleri inşa etmek
- **React Router Dom**: Uygulama içi (SPA) sayfa yönlendirmesi
- `fetch` / `axios`: REST API İstekleri yönetimi

**Backend (Sunucu):**
- **Node.js & Express.js**: Asenkron sunucu çatısı
- **PostgreSQL**: İlişkisel Veritabanı Yönetimi (`pg` kütüphanesi)
- `jsonwebtoken` (JWT): Güvenli kimlik doğrulama işlemleri (Login / Register)
- `multer`: Görsel yükleme işlemi ve dosya/blob buffer yönetimi
- `@google/generative-ai`: Gemini API Entegrasyonu (Görsel okuma ve NLP bazlı yorum çıkarma)
- `bcryptjs` / `bcrypt`: Kullanıcılarına ait olan şifrelerin hash formatında güvenle saklanması

## 🚀 Kurulum & Çalıştırma (Geliştirici Ortamı)

Projeyi bilgisayarınızda çalıştırmak için aşağıdaki adımları izleyebilirsiniz.

### Ön Koşullar
- Node.js (v16 veya üzeri)
- PostgreSQL (Kurulu ve varsayılan olarak 5432 portunda çalışır halde olmalı)

### 1️⃣ Repoyu İndirme
```bash
git clone https://github.com/kullanici-adiniz/falcim.git
cd falcim
```

### 2️⃣ Veritabanı ve `.env` Değişkenlerini Hazırlama
**Sunucu (`server`) dizininde gizli bir `.env` dosyası oluşturun ve aşağıdaki değerleri kendi altyapı verilerinize göre doldurun:**
```env
PORT=5000
DB_USER=postgres
DB_PASSWORD=veritabani_sifreniz_buraya
DB_HOST=localhost
DB_PORT=5432
DB_NAME=falcim_db
JWT_SECRET=cok_gizli_anahtariniz_buraya
GEMINI_API_KEY=google_ai_studiodan_alinan_anahtar
```

### 3️⃣ Bağımlılıkları Yükleme ve Sunucuları Başlatma
Proje dizininde her iki klasör için de kütüphaneleri indirin:

**Backend Klasörü:**
```bash
cd server
npm install
npm run dev
```

**Frontend Klasörü (Ayrı bir terminalde açarak):**
```bash
cd client
npm install
npm run dev
```

Uygulamanız varsayılan olarak `http://localhost:5173` adresinde yayında olacaktır!

## 🤝 Katkıda Bulunma
Her türlü öneri, PR veya issue kaydına açığız. Lütfen geliştirmeler yapmak üzere repoyu fork'layın ve `Pull Request` atın.

## 📜 Lisans
Bu proje geliştirilmeye ve eğlence & hobi amaçlı kişiselleştirmeye tamamen açıktır. 
© 2026 FALCIM. TÜM HAKLARI SAKLIDIR.
