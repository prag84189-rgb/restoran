AOS.init()

// scrollspy
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", function() {
    
    let posisi = window.scrollY;
    
    sections.forEach(function(section) {
        
        let atas = section.offsetTop - 150;
        let bawah = atas + section.offsetHeight;
        let id = section.getAttribute("id");
        
        if (posisi >= atas && posisi < bawah) {
            
            navLinks.forEach(function(link) {
                link.classList.remove("active");
            });
            
            let linkAktif = document.querySelector(
                '.nav-link[href="#' + id + '"]'
            );
            
            if (linkAktif) {
                linkAktif.classList.add("active");
                
            }
        }
    });
});

    // mengaktifkan seluruh elemen yang memiliki atribut data-fancybox="gallery"
        Fancybox.bind('[data-fancybox="gallery"]',{
            //pengaturan kustomisasi tambahan (opsional)
            Thumbs: {
                 autoStart: true,// menampilkan thumbnail kecil di bagian bawah saat di-zoom
             },
             Toolbar: {
                display: {
                middle: [],
                right: ["zoom", "slideshow", "fullscreen", "close"],
            }
        },
    });


