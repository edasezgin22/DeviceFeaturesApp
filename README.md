# Device Features App (Lab 12)

**Öğrenci Adı:** Eda Nur Sezgin  
**Öğrenci No:** 220404039

Bu proje, Mobil Programlama Lab 12 (React Native Lab 7) kapsamında geliştirilmiştir. Uygulama, Expo API'lerini kullanarak cihazın yerel donanım özelliklerine (Kamera, GPS, Titreşim vb.) erişimi gösteren kapsamlı bir örnektir.

## 🚀 Proje Özellikleri

Uygulama aşağıdaki yerel cihaz özelliklerini kullanır:

* **📷 Kamera Erişimi:** Uygulama içinden doğrudan fotoğraf çekme ve izin yönetimi.
* **🖼️ Galeri Erişimi:** Cihazın fotoğraf kütüphanesinden resim seçme.
* **📍 Konum (GPS) Servisleri:** Kullanıcının mevcut enlem ve boylam bilgisini alma.
* **🔔 Yerel Bildirimler:** Konum alındığında kullanıcıya bildirim gönderme.
* **📳 Dokunsal Geri Bildirim (Haptics):** Başarılı işlemlerde (fotoğraf çekme, resim seçme) kullanıcıya titreşimle geri bildirim verme.

## 🛠 Kurulum ve Çalıştırma

Projeyi kendi bilgisayarınızda çalıştırmak için aşağıdaki adımları izleyin:

1.  **Bağımlılıkları Yükleyin:**
    Proje klasöründe terminali açın ve gerekli paketleri yükleyin:
    ```bash
    npm install
    ```

2.  **Uygulamayı Başlatın:**
    Expo sunucusunu başlatmak için:
    ```bash
    npx expo start
    ```

3.  **Test Etme:**
    * Expo Go uygulamasını telefonunuza indirin.
    * Terminalde çıkan QR kodunu okutun.
    * *Not: Kamera ve Titreşim özellikleri simülatörde çalışmayabilir, gerçek cihazda test edilmesi önerilir.*

## 📱 Ekranlar

* **HomeScreen:** Navigasyon butonlarının bulunduğu ana giriş ekranı.
* **CameraScreen:** Fotoğraf çekme ve galeriden resim seçme işlemlerinin yapıldığı ekran.
* **LocationScreen:** GPS koordinatlarının alındığı ve bildirim gönderildiği ekran.