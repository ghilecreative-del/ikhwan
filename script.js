/*=========================================
LOADER
=========================================*/

window.addEventListener("load", () => {

    const loader = document.getElementById("loader");

    loader.style.opacity = "0";

    loader.style.visibility = "hidden";

});


/*=========================================
STICKY HEADER
=========================================*/

const header = document.getElementById("header");

window.addEventListener("scroll", () => {

    if(window.scrollY > 80){

        header.classList.add("active");

    }else{

        header.classList.remove("active");

    }

});


/*=========================================
MOBILE MENU
=========================================*/

const menuBtn = document.getElementById("menu-btn");

const nav = document.querySelector("nav");

menuBtn.addEventListener("click", ()=>{

    nav.classList.toggle("active");

});


/*=========================================
AUTO CLOSE MENU
=========================================*/

document.querySelectorAll("nav a").forEach(link=>{

    link.addEventListener("click",()=>{

        nav.classList.remove("active");

    });

});


/*=========================================
ACTIVE MENU
=========================================*/

const sections=document.querySelectorAll("section");

const navLinks=document.querySelectorAll("nav ul li a");

window.addEventListener("scroll",()=>{

    let current="";

    sections.forEach(section=>{

        const top=section.offsetTop-180;

        const height=section.offsetHeight;

        if(pageYOffset>=top){

            current=section.getAttribute("id");

        }

    });

    navLinks.forEach(link=>{

        link.classList.remove("active");

        if(link.getAttribute("href")==="#"+current){

            link.classList.add("active");

        }

    });

});

document.querySelectorAll(".genix-item").forEach(item => {

    item.addEventListener("click", function () {

        this.classList.add("clicked");

        setTimeout(() => {
            this.classList.remove("clicked");
        }, 300);

    });

});

/*=========================================
DARK MODE
=========================================*/

const themeBtn=document.getElementById("theme-btn");

themeBtn.addEventListener("click",()=>{

    document.body.classList.toggle("light");

    const icon=themeBtn.querySelector("i");

    if(document.body.classList.contains("light")){

        icon.className="ri-sun-line";

    }else{

        icon.className="ri-moon-line";

    }

});


/*=========================================
BACK TO TOP
=========================================*/

const topBtn=document.querySelector(".scroll-top");

window.addEventListener("scroll",()=>{

    if(window.scrollY>500){

        topBtn.classList.add("show");

    }else{

        topBtn.classList.remove("show");

    }

});


/*=========================================
SCROLL REVEAL
=========================================*/

const revealElements=document.querySelectorAll(

".service-card,.portfolio-card,.testimonial-card,.about-wrapper,.exp-card,.info-box,.contact-form"

);

function reveal(){

    revealElements.forEach(el=>{

        const windowHeight=window.innerHeight;

        const top=el.getBoundingClientRect().top;

        if(top<windowHeight-80){

            el.classList.add("fade-up");

            el.classList.add("show");

        }

    });

}

window.addEventListener("scroll",reveal);

reveal();


/*=========================================
COUNTER
=========================================*/

const counters=document.querySelectorAll(".exp-card h2");

let counterStarted=false;

function startCounter(){

    if(counterStarted) return;

    const section=document.querySelector(".experience");

    const top=section.getBoundingClientRect().top;

    if(top<window.innerHeight-120){

        counterStarted=true;

        counters.forEach(counter=>{

            const target=parseInt(counter.innerText);

            let count=0;

            const speed=target/80;

            const update=()=>{

                count+=speed;

                if(count<target){

                    counter.innerText=Math.floor(count)+"+";

                    requestAnimationFrame(update);

                }else{

                    counter.innerText=target+"+";

                }

            }

            update();

        });

    }

}

window.addEventListener("scroll",startCounter);


/*=========================================
CUSTOM CURSOR
=========================================*/

const cursor=document.querySelector(".cursor");

const cursor2=document.querySelector(".cursor2");

document.addEventListener("mousemove",(e)=>{

    cursor.style.left=e.clientX+"px";

    cursor.style.top=e.clientY+"px";

    cursor2.style.left=e.clientX+"px";

    cursor2.style.top=e.clientY+"px";

});


/*=========================================
PORTFOLIO FILTER
=========================================*/

const filterBtns=document.querySelectorAll(".portfolio-filter button");

filterBtns.forEach(btn=>{

    btn.addEventListener("click",()=>{

        filterBtns.forEach(x=>x.classList.remove("active"));

        btn.classList.add("active");

    });

});


/*=========================================
SMOOTH SCROLL
=========================================*/

document.querySelectorAll('a[href^="#"]').forEach(anchor=>{

    anchor.addEventListener("click",function(e){

        e.preventDefault();

        document.querySelector(this.getAttribute("href")).scrollIntoView({

            behavior:"smooth"

        });

    });

});


/*=========================================
FLOAT IMAGE
=========================================*/

const image=document.querySelector(".image-box");

document.addEventListener("mousemove",(e)=>{

    const x=(window.innerWidth/2-e.pageX)/45;

    const y=(window.innerHeight/2-e.pageY)/45;

    image.style.transform=`rotateY(${x}deg) rotateX(${-y}deg)`;

});


/*=========================================
RESET IMAGE
=========================================*/

document.addEventListener("mouseleave",()=>{

    image.style.transform="rotateY(0deg) rotateX(0deg)";

});


/*=========================================
YEAR FOOTER
=========================================*/

const footerYear=document.querySelector("footer span");

if(footerYear){

    footerYear.innerHTML=`© ${new Date().getFullYear()} All Rights Reserved`;

}
/* ==========================================
   IKHWAN LOADING SCRIPT
   ========================================== */

(function () {

    const loader = document.getElementById("ikhwan-loader");
    const progressBar = document.getElementById("ikhwan-progress-bar");

    // Cek apakah element tersedia
    if (!loader || !progressBar) {
        return;
    }


    let progress = 0;


    /* ==========================================
       ANIMASI PROGRESS
       ========================================== */

    const loading = setInterval(function () {

        /*
         * Progress dibuat sedikit acak
         * agar terlihat lebih natural
         */

        progress += Math.random() * 3 + 1;


        /* Jangan lebih dari 100% */

        if (progress >= 100) {

            progress = 100;

            clearInterval(loading);


            /*
             * Setelah mencapai 100%,
             * tunggu sebentar lalu hilangkan loading
             */

            setTimeout(function () {

                loader.classList.add("ikhwan-hidden");


                /*
                 * Hapus element setelah
                 * animasi fade selesai
                 */

                setTimeout(function () {

                    if (loader) {
                        loader.remove();
                    }

                }, 800);

            }, 300);

        }


        /* Update lebar progress bar */

        progressBar.style.width = progress + "%";


    }, 50);

})();