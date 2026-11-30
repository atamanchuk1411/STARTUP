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
    black.style.zIndex = "1"
    popup.classList.add('di-block')
    cancel_popup.classList.add('di-block')
})

function closeBurger(e) {
    e.preventDefault()
    black.classList.remove('di-block')
    black.style.zIndex = "3"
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
        const x = (e.clientX / picture.offsetWidth - 0.5) * 15;
        const y = (e.clientY / picture.offsetHeight - 0.5) * 15;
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

const categories = [
    ['Branding', 'Design'],
    ['Branding', 'Development'],
    ['Branding', 'Strategy'],
    ['Design', 'Strategy'],
    ['Design', 'Development'],
    ['Development', 'Strategy'],
    ['Development', 'Branding'],
    ['Strategy', 'Development'],
    ['Strategy', 'Branding', 'Design']
];

const buttons = document.querySelectorAll(".filter");
const cards = document.querySelectorAll('.examples > div');
let active = localStorage.getItem('works') || 'All';

function projects(selectedCategory) {
    active = selectedCategory
    buttons.forEach(function(link) {
        const text = link.textContent;
        if (text === selectedCategory) {
            link.style.color = '#c0301c';
        } else {
            link.style.color = '#555';
        }
    });
    cards.forEach(function(card, index) {
        const cardCategories = categories[index];
        if (selectedCategory === 'All' || cardCategories.includes(selectedCategory)) {
            card.style.display = '';
        } else {
            card.style.display = 'none';
        }
    });

    localStorage.setItem('works', selectedCategory);
};

buttons.forEach(function(link) {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const chosen = link.textContent;
        projects(chosen);
    });
});

projects(active);
window.addEventListener('resize', function() {
    projects(active);
});

const box = document.querySelector(".fonts .viewport");
const line = document.querySelector(".fonts .pictures");
const pics = document.querySelectorAll(".fonts .pictures img");

for (let i = 0; i < pics.length; i++) {
    line.appendChild(pics[i].cloneNode(true));
}

let wide = 0;
let moveSlider = 0;

function show() {
    if (window.innerWidth <= 400) {
        return 1;
    }
    if (window.innerWidth <= 500) {
        return 2;
    }
    if (window.innerWidth <= 750) {
        return 3;
    }
    if (window.innerWidth <= 1000) {
        return 4;
    }
    return 5;
}
function size() {
    const count = show();
    const one = (box.clientWidth - 40 * (count - 1)) / count;
    const all = document.querySelectorAll(".fonts .pictures img");
    for (let i = 0; i < all.length; i++) {
        all[i].style.width = one + "px";
    }
    wide = (one + 40) * pics.length;
    moveSlider = -wide;
}
function go() {
    moveSlider = moveSlider + 1;
    if (moveSlider >= 0) {
        moveSlider = -wide;
    }
    line.style.transform = "translateX(" + moveSlider + "px)";
    requestAnimationFrame(go);
}

size();
go();

window.addEventListener("resize", function () {
    size();
});

const slides = document.querySelectorAll(".comments div");
const dots = document.querySelectorAll(".dots a");

let current = 0;
let timer;

function number(index) {
    current = index;
    slides.forEach(function (slide, i) {
        if (i === index) {
            slide.style.opacity = "1";
            slide.style.visibility = "visible";
        } else {
            slide.style.opacity = "0";
            slide.style.visibility = "hidden";
        }
    });
    dots.forEach(function (dot, i) {
        if (i === index) {
            dot.style.backgroundColor = "#c0301c";
        } else {
            dot.style.backgroundColor = "#ddd";
        }
    });
}

function run() {
    clearInterval(timer);
    timer = setInterval(function () {
        let next = current + 1;
        if (next >= slides.length) {
            next = 0;
        }
        number(next);
    }, 4000);
}

dots.forEach(function (dot, index) {
    dot.addEventListener("click", function (e) {
        e.preventDefault();
        number(index);
        run();
    });
});

slides.forEach(function (slide) {
    slide.addEventListener("mouseenter", function () {
        clearInterval(timer);
    });
    slide.addEventListener("mouseleave", function () {
        run();
    });
});

number(0);
run();

const open_basket = document.querySelector(".open_basket")
const shopping = document.querySelector(".shopping")
const cancel_basket = document.querySelector(".cross")

open_basket.addEventListener("click", function(e){
    e.preventDefault()
    black.classList.add('di-block')
    shopping.style.display = "block";
})

function closeBasket(e) {
    e.preventDefault()
    black.classList.remove('di-block')
    shopping.style.display = "none";
}

cancel_basket.addEventListener("click", closeBasket)
black.addEventListener("click", closeBasket)

const addButton = document.querySelectorAll(".view");
const totalCost = document.querySelector(".cost");
const cardItems = document.querySelectorAll(".purchases .item");

function getPrice(cardItem) {
    return Number(cardItem.querySelector(".cost1").textContent.split("$")[1])
}

function updateTotal() {
    let total = 0
    cardItems.forEach((item) => {
        const count = Number(item.querySelector(".num").textContent)
        if (count > 0) {
            item.style.display = "flex"
            total += count * getPrice(item)
        } else {
            item.style.display = "none"
        }
    })
    totalCost.textContent = `Загальна сума: $${total}`
}

addButton.forEach((btn) => {
    btn.addEventListener("click", function (e) {
        e.preventDefault()
        let targetItem = null;
        const captionText = this.closest(".picture").querySelector(".caption").textContent.trim()
        for (let i = 0; i < cardItems.length; i++) {
            if (cardItems[i].querySelector("p").textContent.includes(captionText)) {
                targetItem = cardItems[i]
                break
            }
        }
        const num = targetItem.querySelector(".num")
        const currentCount = Number(num.textContent)
        if (currentCount > 0) {
            num.textContent = currentCount + 1
        } else {
            num.textContent = 1
        }
        updateTotal()
    })
})

cardItems.forEach((item) => {
    const num = item.querySelector(".num")

    item.querySelector(".plus").addEventListener("click", function (e) {
        e.preventDefault()
        num.textContent = Number(num.textContent) + 1
        updateTotal()
    })

    item.querySelector(".minus").addEventListener("click", function (e) {
        e.preventDefault()
        if ((Number(num.textContent) - 1) <= 0) {
            num.textContent = 0
            item.style.display = "none";
        } else {
            num.textContent = Number(num.textContent) - 1;
        }
        updateTotal()
    })
})
updateTotal()

const getStarted = document.querySelector(".getStarted")
const autorization = document.querySelector(".autorisation")
const boxes = document.querySelectorAll(".codeBox")
const numbers = document.querySelectorAll(".numberBox")
const buttonAu = document.querySelector(".buttonAu")
const toChange = document.querySelector(".toChange")
const past = document.querySelector(".numbers")
const cancel_autorization = document.querySelector(".cancel_autorization")

getStarted.addEventListener("click", function(e) {
    e.preventDefault()
    black.classList.add('di-block')
    autorization.style.display = "flex"
})

numbers.forEach(num => {
    num.addEventListener("dragstart", function() {
        setTimeout(() => {
            this.classList.add("hide")
        }, 0)
    })
    
    num.addEventListener("dragend", function() {
        this.classList.remove("hide")
        this.classList.add("pos")
    })
})

boxes.forEach(box => {
    box.addEventListener("dragover", function(e) {
        e.preventDefault()
    })
    box.addEventListener("dragenter", function(e) {
        e.preventDefault()
    })
    box.addEventListener("drop", function(e) {
        e.preventDefault();
        const numb = document.querySelector(".hide");
        const exist = this.querySelector(".numberBox");
        if (exist && exist !== numb) {
            exist.classList.remove("pos");
            past.appendChild(exist)
        }
        this.appendChild(numb);
    })
})

buttonAu.addEventListener("click", function (e) {
    e.preventDefault();
    let verification = true;
    boxes.forEach(box => {
        const inside = box.querySelector(".numberBox");
        if (!inside) {
            verification = false;
            return;
        }
        if (box.classList.contains("cod1") && !inside.classList.contains("num2")) {
            verification = false;
        }
        if (box.classList.contains("cod2") && !inside.classList.contains("num9")) {
            verification = false;
        }
        if (box.classList.contains("cod3") && !inside.classList.contains("num5")) {
            verification = false;
        }
        if (box.classList.contains("cod4") && !inside.classList.contains("num7")) {
            verification = false;
        }
    });
    if (verification == true) {
        black.classList.remove('di-block')
        autorization.style.display = "none";
        toChange.textContent = "WELCOME ADMINISTRATOR!";
    } else {
        boxes.forEach(box => {
            const exist = box.querySelector(".numberBox");
            exist.classList.remove("pos");
            past.appendChild(exist);
        });
    }
});

function closeAu(e) {
    e.preventDefault()
    black.classList.remove('di-block')
    autorization.style.display = "none"
}

cancel_autorization.addEventListener("click", closeAu)
black.addEventListener("click", closeAu)