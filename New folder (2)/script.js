// Loader
window.addEventListener("load", () => {
    const loader = document.getElementById("loader");

    setTimeout(() => {
        loader.style.opacity = "0";
        loader.style.visibility = "hidden";
    }, 800);
});

// Search Books
const search = document.getElementById("search");

search.addEventListener("keyup", () => {

    const value = search.value.toLowerCase();

    const books = document.querySelectorAll(".book");

    books.forEach(book => {

        const title = book.querySelector("h2").textContent.toLowerCase();

        const author = book.querySelector("p").textContent.toLowerCase();

        if (
            title.includes(value) ||
            author.includes(value)
        ) {
            book.style.display = "block";
        } else {
            book.style.display = "none";
        }

    });

});

// Dark Mode
const darkBtn = document.getElementById("darkBtn");

darkBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark");

});

// Like Button
const likes = document.querySelectorAll(".like-btn");

likes.forEach(btn => {

    btn.addEventListener("click", () => {

        btn.classList.toggle("active");

        if (btn.classList.contains("active")) {

            btn.innerHTML =
                '<i class="fa-solid fa-heart"></i>';

        } else {

            btn.innerHTML =
                '<i class="fa-regular fa-heart"></i>';

        }

    });

});
// Back To Top Button

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {

    if (window.scrollY > 400) {

        topBtn.style.display = "block";

    } else {

        topBtn.style.display = "none";

    }

});

topBtn.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});

// Visitor Counter (Browser)

let visitors = localStorage.getItem("visitors");

if (visitors === null) {

    visitors = 1;

} else {

    visitors = Number(visitors) + 1;

}

localStorage.setItem("visitors", visitors);

const visitorCounter = document.getElementById("visitorCounter");

if (visitorCounter) {

    visitorCounter.textContent = visitors;

}

// Counter Animation

const counters = document.querySelectorAll(".box h2");

counters.forEach(counter => {

    const text = counter.innerText;

    const number = parseFloat(text);

    if (!isNaN(number)) {

        let start = 0;

        const end = number;

        const timer = setInterval(() => {

            start += Math.ceil(end / 40);

            if (start >= end) {

                counter.innerText = text;

                clearInterval(timer);

            } else {

                if (text.includes("+")) {

                    counter.innerText = start + "+";

                } else if (text.includes("★")) {

                    counter.innerText = start;

                } else {

                    counter.innerText = start;

                }

            }

        }, 30);

    }

});

// Buy Now Animation

const buyButtons = document.querySelectorAll(".buy-btn");

buyButtons.forEach(button => {

    button.addEventListener("click", () => {

        button.innerHTML = "Opening...";

        setTimeout(() => {

            button.innerHTML = "Buy Now";

        }, 1200);

    });

});
// ===============================
// Save Dark Mode
// ===============================

if(localStorage.getItem("theme") === "dark"){

    document.body.classList.add("dark");

}

darkBtn.addEventListener("click",()=>{

    if(document.body.classList.contains("dark")){

        localStorage.setItem("theme","dark");

    }else{

        localStorage.setItem("theme","light");

    }

});

// ===============================
// Save Like Buttons
// ===============================

const likeButtons=document.querySelectorAll(".like-btn");

likeButtons.forEach((btn,index)=>{

    if(localStorage.getItem("like"+index)==="true"){

        btn.classList.add("active");

        btn.innerHTML='<i class="fa-solid fa-heart"></i>';

    }

    btn.addEventListener("click",()=>{

        if(btn.classList.contains("active")){

            localStorage.setItem("like"+index,"true");

        }else{

            localStorage.setItem("like"+index,"false");

        }

    });

});

// ===============================
// Scroll Reveal Animation
// ===============================

const reveals=document.querySelectorAll(".book,.box,.category,.review");

function revealItems(){

    reveals.forEach(item=>{

        const top=item.getBoundingClientRect().top;

        const screen=window.innerHeight;

        if(top<screen-120){

            item.style.opacity="1";

            item.style.transform="translateY(0)";

        }

    });

}

reveals.forEach(item=>{

    item.style.opacity="0";

    item.style.transform="translateY(50px)";

    item.style.transition=".7s";

});

window.addEventListener("scroll",revealItems);

revealItems();

// ===============================
// Current Year
// ===============================

const year=document.getElementById("year");

if(year){

    year.textContent=new Date().getFullYear();

}

// ===============================
// Book Hover Effect
// ===============================

document.querySelectorAll(".book").forEach(book=>{

    book.addEventListener("mouseenter",()=>{

        book.style.boxShadow="0 20px 50px rgba(0,198,255,.35)";

    });

    book.addEventListener("mouseleave",()=>{

        book.style.boxShadow="0 10px 30px rgba(0,0,0,.25)";

    });

});

// ===============================
// Newsletter
// ===============================

const subscribe=document.getElementById("subscribeBtn");

if(subscribe){

subscribe.addEventListener("click",()=>{

const email=document.getElementById("email");

if(email.value===""){

alert("Please enter your email.");

}else{

alert("Thank you for subscribing!");

email.value="";

}

});

}

// ===============================
// Console Message
// ===============================

console.log("BookVerse Loaded Successfully");