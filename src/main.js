import './assets/styles/style.sass'

const black = document.querySelector("#black")
const open_popup = document.querySelector(".open")
const cancel_popup = document.querySelector(".cancel_popup")
const popup = document.querySelector(".menu")
const extra = ". Lorem ipsum dolor sit amet consectetur adipisicing elit. Facilis itaque laborum quis delectus explicabo eos at sequi, veniam aperiam, nesciunt quia modi id dolores voluptatem sit quam. Illo, adipisci numquam.Lorem ipsum dolor sit amet consectetur adipisicing elit. Facilis itaque laborum quis delectus explicabo eos at sequi, veniam aperiam, nesciunt quia modi id dolores voluptatem sit quam. Illo, adipisci numquam."
const header = document.querySelector(".header");
const parallax = document.querySelectorAll(".parallax")
const changeTexts = document.querySelector(".changeTexts")

open_popup.addEventListener("click", function(e){
    e.preventDefault()
    black.classList.add('di-block')
    popup.classList.add('di-block')
    cancel_popup.classList.add('di-block')
    console.log("+")
})

function closeBurger(e) {
    e.preventDefault()
    black.classList.remove('di-block')
    popup.classList.remove('di-block')
    cancel_popup.classList.remove('di-block')
}

cancel_popup.addEventListener("click", closeBurger)
black.addEventListener("click", closeBurger)

document.querySelectorAll(".read").forEach((read) => {
    let add = false;
    read.addEventListener("click", (e) => {
        e.preventDefault();
        const section = read.closest("section");
        const des = section.querySelector(".post_des");
        if (add == false) {
            add = true;
            des.append(extra);
            read.textContent = "CLOSE"
        } else {
            add = false;
            des.textContent = des.textContent.slice(0, -extra.length);
            read.textContent = "READ MORE"
        }
    });
});

function scrollHeader() {
  if (window.scrollY > 80) {
    header.classList.add("scrolled");
    header.classList.remove("header");
    header.classList.remove("wrapper");
    header.style.padding = "20rem 5%";
    header.style.boxSizing = "border-box";
  } else {
    header.classList.remove("scrolled");
    header.classList.add("header");
    header.classList.add("wrapper");
    header.style.padding = "0";
    header.style.boxSizing = "";
  }
}

window.addEventListener("scroll", scrollHeader);
scrollHeader();

parallax.forEach(picture => {
    picture.addEventListener("mousemove", (e) => {
        const x = (e.clientX / picture.offsetWidth - 0.5) * 20;
        const y = (e.clientY / picture.offsetHeight - 0.5) * 20;
        picture.style.backgroundPosition = `${50 + x}% ${50 + y}%`;

    });
    picture.addEventListener("mouseleave", () => {
        picture.style.backgroundPosition = "center";
    });
});

let clicks = 0;
const hack = document.querySelector(".hack")
const This = document.querySelector(".this")
const site = document.querySelector(".site")

changeTexts.addEventListener("click", () => {
    clicks++;
    if(clicks == 3) {
        hack.textContent = "HACK"
        This.textContent = "THIS"
        site.textContent = "SITE"
        hack.style.color = "#c0301c"
        This.style.color = "#c0301c"
        site.style.color = "#c0301c"
        hack.style.fontSize = "30rem"
        This.style.fontSize = "30rem"
        site.style.fontSize = "30rem"
    }
})

const containers = document.querySelectorAll(".container");

window.addEventListener("scroll", () => {
    containers.forEach(container => {
        if (container.getBoundingClientRect().top < window.innerHeight - 100) {
            container.style.opacity = "1";
        }
    });
});

const prev = document.querySelector(".greyBox");
const next = document.querySelector(".greyBox2");
let move = 0;

function start() {
    const cardList = document.querySelectorAll(".men > div");
    const cards = [];
    for (let i = 0; i < cardList.length; i++) {
        cards.push(cardList[i]);
    }
    return cards;
}

function howMany() {
    if (window.innerWidth <= 500) {
        return 1;
    }
    if (window.innerWidth <= 750) {
        return 2;
    }
    if (window.innerWidth <= 1000) {
        return 3;
    }
    if (window.innerWidth > 1000) {
        return 4;
    }
}

function Order() {
    const cards = start();
    const all = cards.length;
    const amount = howMany();

    for (let i = 0; i < all; i++) {
        let orderI = (i + move) % all;
        if (orderI < 0) {
            orderI = orderI + all;
        }
        cards[i].style.order = orderI;
        if (orderI < amount) {
            cards[i].style.display = "";
        } else {
            cards[i].style.display = "none";
        }
    }
}

function moveToNext() {
    move = move - 1;
    Order();
}

function moveToPrev() {
    move = move + 1;
    Order();
}

Order();

window.addEventListener("resize", function () {
    Order();
});

prev.addEventListener("click", function (e) {
    e.preventDefault();
    moveToPrev();
});

next.addEventListener("click", function (e) {
    e.preventDefault();
    moveToNext();
});