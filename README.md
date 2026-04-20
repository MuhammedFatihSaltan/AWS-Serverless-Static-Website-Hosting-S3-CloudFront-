AWS Serverless Static Website Hosting (S3 + CloudFront)
Bu proje, modern bulut mimarisi prensipleri kullanılarak yüksek performanslı, güvenli ve maliyet etkin bir statik web sitesi barındırma altyapısının kurulumunu içerir. AWS'nin sunucusuz (serverless) servisleri kullanılarak, bakım gerektirmeyen ve küresel ölçekte dağıtılmış bir yapı oluşturulmuştur.

🏗️ Mimari Şeması
Proje temel olarak şu bileşenlerden oluşmaktadır:

Amazon S3: Web sitesi dosyalarının (HTML, CSS, JS) güvenli bir şekilde saklandığı nesne depolama alanı.

Amazon CloudFront: İçeriği dünya çapındaki uç konumlara (Edge Locations) dağıtan CDN servisi.

Origin Access Control (OAC): S3 bucket'ını dış dünyaya tamamen kapatıp, içeriğe sadece CloudFront üzerinden erişilmesini sağlayan güvenlik mekanizması.

🚀 Öne Çıkan Özellikler
Global Performans: CloudFront sayesinde kullanıcılar siteye kendilerine en yakın AWS sunucusundan erişir, bu da gecikme süresini (latency) minimize eder.

Uçtan Uca Güvenlik: S3 bucket'ı %100 "Private" (Gizli) tutulmuş, tüm trafik otomatik olarak HTTPS protokolüne yönlendirilmiştir.

Serverless Yapı: Herhangi bir sunucu yönetimi veya işletim sistemi güncellemesi gerektirmez; altyapı AWS tarafından yönetilir.

Maliyet Etkinliği: "Kullandığın kadar öde" modeli ile sadece gelen trafik miktarına göre maliyet oluşur.

🛠️ Teknik Kurulum Adımları
S3 Yapılandırması: * eu-central-1 (Frankfurt) bölgesinde özel bir bucket oluşturuldu.

"Block all public access" ayarı ile tüm doğrudan internet erişimi kapatıldı.

CloudFront Dağıtımı:

S3 bucket "Origin" olarak tanımlandı.

OAC (Origin Access Control) yapılandırılarak S3 erişimi kısıtlandı.

index.html dosyası "Default Root Object" olarak atandı.

Güvenlik Politikaları:

S3 üzerinde CloudFront'un dijital anahtarını tanıyan özel bir Bucket Policy (JSON) yapılandırıldı.

Viewer Protocol Policy: "Redirect HTTP to HTTPS" olarak ayarlandı.

🎓 Kazandığım Yetkinlikler
Bu proje sürecinde aşağıdaki DevOps ve Cloud kavramlarını uygulamalı olarak deneyimledim:

Cloud Infrastructure (Bulut Altyapısı) yönetimi.

CDN (Content Delivery Network) ve Caching stratejileri.

Identity and Access Management (IAM) ve kaynak bazlı politikalar.

Web güvenliği ve SSL/TLS sertifikasyonu.

🌐 Canlı Önizleme
Projeyi AWS CloudFront üzerinden canlı olarak buradan görüntüleyebilirsiniz: [https://d2e3co1ljg3bn1.cloudfront.net/] 

