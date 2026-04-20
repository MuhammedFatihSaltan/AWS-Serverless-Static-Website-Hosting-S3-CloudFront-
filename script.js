// Sayfa yüklendiğinde çalışacak
document.addEventListener('DOMContentLoaded', function() {
    
    // Hoşgeldin butonu
    const welcomeBtn = document.getElementById('welcomeBtn');
    const techBtn = document.getElementById('techBtn');
    const messageBox = document.getElementById('messageBox');
    
    if (welcomeBtn) {
        welcomeBtn.addEventListener('click', function() {
            messageBox.innerHTML = '🎉 Hoş geldin! Bu site S3 + CloudFront ile yayınlanıyor.';
            messageBox.style.background = '#d4edda';
            messageBox.style.color = '#155724';
            setTimeout(() => {
                messageBox.style.opacity = '0';
                setTimeout(() => {
                    messageBox.innerHTML = '';
                    messageBox.style.opacity = '1';
                }, 500);
            }, 3000);
        });
    }
    
    if (techBtn) {
        techBtn.addEventListener('click', function() {
            const techs = ['AWS ☁️', 'Docker 🐳', 'Kubernetes ⚙️', 'Terraform 🏗️', 'Jenkins 🔧', 'Prometheus 📊'];
            let techList = '🔧 Kullandığım teknolojiler: <br>';
            techList += techs.join(' | ');
            messageBox.innerHTML = techList;
            messageBox.style.background = '#cce5ff';
            messageBox.style.color = '#004085';
            setTimeout(() => {
                messageBox.style.opacity = '0';
                setTimeout(() => {
                    messageBox.innerHTML = '';
                    messageBox.style.opacity = '1';
                }, 500);
            }, 4000);
        });
    }
    
    // Ziyaretçi sayacı (localStorage ile)
    let visitCount = localStorage.getItem('siteVisitCount');
    if (visitCount === null) {
        visitCount = 1;
    } else {
        visitCount = parseInt(visitCount) + 1;
    }
    localStorage.setItem('siteVisitCount', visitCount);
    
    const visitSpan = document.getElementById('visitCount');
    if (visitSpan) {
        visitSpan.textContent = visitCount;
    }
    
    // Skill bar'lara animasyon ekle
    const skillBars = document.querySelectorAll('.skill-progress');
    skillBars.forEach(bar => {
        const width = bar.style.width;
        bar.style.width = '0%';
        setTimeout(() => {
            bar.style.width = width;
        }, 200);
    });
    
    // Navbar scroll efekti
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                navbar.style.background = 'rgba(255, 255, 255, 1)';
            } else {
                navbar.style.background = 'rgba(255, 255, 255, 0.95)';
            }
        });
    }
    
    // Konsola yazdır (geliştirici mesajı)
    console.log('🚀 Site başarıyla yüklendi! S3 + CloudFront projesi çalışıyor.');
});

// Dinamik yıl footer'a ekle (isteğe bağlı)
const year = new Date().getFullYear();
const footer = document.querySelector('footer p');
if (footer) {
    footer.innerHTML = footer.innerHTML.replace('2025', year);
}