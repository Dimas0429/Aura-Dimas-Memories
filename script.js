/*==================================================
        DIMAS ❤️ AURA | OUR MEMORIES
                PART 3A
==================================================*/

/* ==========================
        LOADER
========================== */

window.addEventListener("load", () => {

    const loader = document.getElementById("loader");

    setTimeout(() => {

        if(loader){
            loader.style.opacity = "0";

            setTimeout(() => {
                loader.style.display = "none";
            },500);
        }

    },1800);

});


/* ==========================
      ELEMENT
========================== */

const welcome = document.getElementById("welcome");
const openBtn = document.getElementById("openWebsite");
const music = document.getElementById("music");

const navbar = document.querySelector("header");
const navLinks = document.querySelectorAll("nav a");

const sections = document.querySelectorAll("section");


/* ==========================
     OPEN WEBSITE
========================== */

if(openBtn){

    openBtn.addEventListener("click",()=>{

        welcome.style.display="none";

        if(music){

            music.volume = 0.4;

            music.play().catch(()=>{});

        }

    });

}


/* ==========================
      MUSIC BUTTON
========================== */

const musicBtn = document.querySelector(".music-btn");

if(musicBtn){

    musicBtn.addEventListener("click",()=>{

        if(music.paused){

            music.play();

            musicBtn.innerHTML =
            '<i class="fa-solid fa-volume-high"></i>';

        }else{

            music.pause();

            musicBtn.innerHTML =
            '<i class="fa-solid fa-volume-xmark"></i>';

        }

    });

}


/* ==========================
      NAVBAR ACTIVE
========================== */

window.addEventListener("scroll",()=>{

    let current = "";

    sections.forEach(section=>{

        const sectionTop = section.offsetTop - 120;

        if(window.scrollY >= sectionTop){

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link=>{

        link.classList.remove("active");

        if(link.getAttribute("href") === "#" + current){

            link.classList.add("active");

        }

    });

});


/* ==========================
      NAVBAR SHADOW
========================== */

window.addEventListener("scroll",()=>{

    if(window.scrollY > 50){

        navbar.classList.add("scrolled");

    }else{

        navbar.classList.remove("scrolled");

    }

});


/* ==========================
      SCROLL REVEAL
========================== */

const observer = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

},{
    threshold:0.2
});

document.querySelectorAll(
".timeline-item,.gallery-card,.counter-card,.dream-card,.ending-card,.letter-container"
).forEach(el=>{

    observer.observe(el);

});


/*==================================================
        DIMAS ❤️ AURA | OUR MEMORIES
                PART 3B
==================================================*/

/* ==========================
        HERO TYPING
========================== */

const heroTyping = document.getElementById("typing");

const heroText = "Every moment with you becomes my favorite memory ❤️";

let heroIndex = 0;

function heroType(){

    if(!heroTyping) return;

    if(heroIndex < heroText.length){

        heroTyping.innerHTML += heroText.charAt(heroIndex);

        heroIndex++;

        setTimeout(heroType,70);

    }

}

setTimeout(heroType,2000);


/* ==========================
      TOGETHER SINCE
========================== */

// GANTI jika tanggal jadian berubah
const anniversary = new Date("2025-09-13T17:18:24");

function updateTogether() {
    const now = new Date();
    let diff = now - anniversary;

    if (diff < 0) diff = 0;

    // 1. Hitung Tahun dan sisa milidetiknya
    const msInYear = 1000 * 60 * 60 * 24 * 365;
    const years = Math.floor(diff / msInYear);
    diff %= msInYear; // Sisa milidetik setelah diambil tahun

    // 2. Hitung Hari dari sisa milidetik tersebut
    const msInDay = 1000 * 60 * 60 * 24;
    const days = Math.floor(diff / msInDay);
    diff %= msInDay; // Sisa milidetik setelah diambil hari

    // 3. Hitung Jam dari sisa milidetik tersebut
    const msInHour = 1000 * 60 * 60;
    const hours = Math.floor(diff / msInHour);
    diff %= msInHour; // Sisa milidetik setelah diambil jam

    // 4. Hitung Menit dari sisa milidetik tersebut
    const msInMinute = 1000 * 60;
    const minutes = Math.floor(diff / msInMinute);

    // Update ke HTML
    document.getElementById("years").textContent = years;
    document.getElementById("days").textContent = days;
    document.getElementById("hours").textContent = hours;
    document.getElementById("minutes").textContent = minutes;
}

updateTogether();

setInterval(updateTogether, 1000);


/* ==========================
     LOVE LETTER TYPING
========================== */

const letterText = `Hai Aura ❤️,

Terima kasih karena sudah hadir di hidup aku.

Website ini memang sederhana, tapi setiap bagian di dalamnya dibuat dengan penuh rasa sayang.

Semoga semua foto yang ada di sini menjadi awal dari ribuan kenangan lain yang akan kita buat bersama.

Terima kasih sudah menjadi alasan kenapa hari-hariku terasa lebih indah.

I Love You, Always.

- Dimas ❤️`;

const typingLetter = document.getElementById("typing-text");

let letterIndex = 0;

function typeLetter(){

    if(!typingLetter) return;

    if(letterIndex < letterText.length){

        typingLetter.innerHTML += letterText.charAt(letterIndex);

        letterIndex++;

        setTimeout(typeLetter,35);

    }

}

const letterSection = document.getElementById("letter");

if(letterSection){

    const letterObserver = new IntersectionObserver(entries=>{

        entries.forEach(entry=>{

            if(entry.isIntersecting && typingLetter.innerHTML===""){

                typeLetter();

            }

        });

    },{

        threshold:0.3

    });

    letterObserver.observe(letterSection);

}


/* ==========================
      FLOATING HEARTS
========================== */

const heartContainer = document.getElementById("hearts-container");

function createHeart(){

    if(!heartContainer) return;

    const heart = document.createElement("div");

    heart.className = "heart";

    heart.innerHTML = ["❤","💖","💕","💗"][Math.floor(Math.random()*4)];

    heart.style.left = Math.random()*100+"%";

    heart.style.fontSize = (18+Math.random()*22)+"px";

    heart.style.animationDuration = (5+Math.random()*4)+"s";

    heartContainer.appendChild(heart);

    setTimeout(()=>{

        heart.remove();

    },9000);

}

setInterval(createHeart,600);


/* ==========================
      NUMBER ANIMATION
========================== */

function animateValue(el,end){

    if(!el) return;

    let start = 0;

    const speed = 25;

    const timer = setInterval(()=>{

        start++;

        el.textContent = start;

        if(start >= end){

            clearInterval(timer);

        }

    },speed);

}


/*==================================================
        DIMAS ❤️ AURA | OUR MEMORIES
                PART 3C
==================================================*/

/* ==========================
        LIGHTBOX GALLERY
========================== */

const galleryImages = document.querySelectorAll(".gallery-card img");
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const closeLightbox = document.getElementById("closeLightbox");
const prevPhoto = document.getElementById("prevPhoto");
const nextPhoto = document.getElementById("nextPhoto");

let currentImage = 0;

function showPhoto(index){

    if(!lightbox || !lightboxImage) return;

    lightbox.style.display = "flex";

    lightboxImage.src = galleryImages[index].src;
    lightboxImage.alt = galleryImages[index].alt;

}

galleryImages.forEach((img,index)=>{

    img.addEventListener("click",()=>{

        currentImage = index;

        showPhoto(currentImage);

    });

});

if(closeLightbox){

    closeLightbox.onclick = ()=>{

        lightbox.style.display = "none";

    }

}

if(prevPhoto){

    prevPhoto.onclick = ()=>{

        currentImage--;

        if(currentImage < 0){

            currentImage = galleryImages.length-1;

        }

        showPhoto(currentImage);

    }

}

if(nextPhoto){

    nextPhoto.onclick = ()=>{

        currentImage++;

        if(currentImage >= galleryImages.length){

            currentImage = 0;

        }

        showPhoto(currentImage);

    }

}

if(lightbox){

    lightbox.addEventListener("click",(e)=>{

        if(e.target === lightbox){

            lightbox.style.display="none";

        }

    });

}

/* ==========================
      KEYBOARD CONTROL
========================== */

document.addEventListener("keydown",(e)=>{

    if(!lightbox) return;

    if(lightbox.style.display!=="flex") return;

    if(e.key==="Escape"){

        lightbox.style.display="none";

    }

    if(e.key==="ArrowRight"){

        nextPhoto.click();

    }

    if(e.key==="ArrowLeft"){

        prevPhoto.click();

    }

});


/* ==========================
     DOUBLE CLICK LOVE
========================== */

galleryImages.forEach(img=>{

    img.addEventListener("dblclick",()=>{

        const love=document.createElement("div");

        love.innerHTML="❤️";

        love.style.position="absolute";
        love.style.left="50%";
        love.style.top="50%";
        love.style.transform="translate(-50%,-50%)";
        love.style.fontSize="80px";
        love.style.pointerEvents="none";
        love.style.animation="lovePop .8s forwards";

        img.parentElement.appendChild(love);

        setTimeout(()=>{

            love.remove();

        },800);

    });

});

const loveStyle=document.createElement("style");

loveStyle.innerHTML=`

@keyframes lovePop{

0%{
opacity:0;
transform:translate(-50%,-50%) scale(.3);
}

50%{
opacity:1;
transform:translate(-50%,-50%) scale(1.4);
}

100%{
opacity:0;
transform:translate(-50%,-50%) scale(2);
}

}

`;

document.head.appendChild(loveStyle);


/* ==========================
      PARALLAX HERO
========================== */

window.addEventListener("scroll",()=>{

    const hero=document.querySelector("#home");

    if(hero){

        hero.style.backgroundPositionY=
        window.scrollY*0.35+"px";

    }

});


/* ==========================
      ENDING EFFECT
========================== */

const ending=document.getElementById("ending");

let endingPlayed=false;

window.addEventListener("scroll",()=>{

    if(!ending || endingPlayed) return;

    const top=ending.getBoundingClientRect().top;

    if(top<250){

        endingPlayed=true;

        for(let i=0;i<35;i++){

            setTimeout(()=>{

                createHeart();

            },i*120);

        }

    }

});


/* ==========================
      SMOOTH SCROLL
========================== */

document.querySelectorAll('a[href^="#"]').forEach(anchor=>{

    anchor.addEventListener("click",(e)=>{

        e.preventDefault();

        const target=document.querySelector(anchor.getAttribute("href"));

        if(target){

            target.scrollIntoView({

                behavior:"smooth"

            });

        }

    });

});


/* ==========================
      CONSOLE MESSAGE ❤️
========================== */

console.log("%cDimas ❤️ Aura",
"color:#ff4f8d;font-size:24px;font-weight:bold;");

console.log("%cIf you are reading this, thank you for visiting our memories ❤️",
"color:#666;font-size:14px;");