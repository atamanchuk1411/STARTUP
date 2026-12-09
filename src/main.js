import './assets/styles/style.sass'

const black = document.querySelector("#black")
const open_popup = document.querySelector(".open")
const cancel_popup = document.querySelector(".cancel_popup")
const popup = document.querySelector(".menu")
const extra = ". Lorem ipsum dolor sit amet consectetur adipisicing elit. Facilis itaque laborum quis delectus explicabo eos at sequi, veniam aperiam, nesciunt quia modi id dolores voluptatem sit quam. Illo, adipisci numquam.Lorem ipsum dolor sit amet consectetur adipisicing elit. Facilis itaque laborum quis delectus explicabo eos at sequi, veniam aperiam, nesciunt quia modi id dolores voluptatem sit quam. Illo, adipisci numquam."
const header = document.querySelector(".header");
const parallax = document.querySelectorAll(".parallax")
const changeTexts = document.querySelector(".changeTexts")
const closeMenu = document.querySelectorAll(".menu a")

open_popup.addEventListener("click", function(e){
    e.preventDefault()
    black.classList.add('di-block')
    black.style.zIndex = "1"
    popup.classList.add('di-block')
    cancel_popup.classList.add('di-block')
})

function closeBurger(e) {
    if (e) {
        e.preventDefault()
    }
    black.classList.remove('di-block')
    black.style.zIndex = "3"
    popup.classList.remove('di-block')
    cancel_popup.classList.remove('di-block')
}

cancel_popup.addEventListener("click", closeBurger)
black.addEventListener("click", closeBurger)
for (let i = 0; i < closeMenu.length; i++) {
    closeMenu[i].addEventListener("click", function () {
        if (window.innerWidth < 800) {
            setTimeout(function () {
                closeBurger();
            }, 100);
        }
    });
}

const btnCheck = document.querySelector(".check");
const btnSend = document.querySelector("button.sendRight");
const popupSend = document.querySelector(".popupSend");
const correct = document.querySelector(".correct");
const crossSend = document.querySelector(".closeForm");

const nameInput = document.querySelector(".item1");
const emailInput = document.querySelector(".item2");
const subjectInput = document.querySelector(".item3");
const companyInput = document.querySelector(".item4");
const messageInput = document.querySelector(".item5");

const outName = document.querySelector(".userName");
const outEmail = document.querySelector(".userEmail");
const outSubject = document.querySelector(".subject");
const outCompany = document.querySelector(".companyName");
const outMessage = document.querySelector(".message");

const emailRegex = /^[A-Za-z][A-Za-z0-9._-]+[A-Za-z0-9]@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+){1,2}$/;

function closeSend(e) {
    e.preventDefault();
    popupSend.style.opacity = "0";
    popupSend.style.pointerEvents = "none";
    black.classList.remove('di-block');
}

const form = document.querySelector("form.bot");
const key = "contactFormData";

if (form) {
    const saved = localStorage.getItem(key);

    if (saved) {
        const data = JSON.parse(saved);
        if (nameInput) {
            if (data.userName) {
                nameInput.value = data.userName;
            } else {
                nameInput.value = "";
            }
        }
        if (emailInput) {
            if (data.userEmail) {
                emailInput.value = data.userEmail;
            } else {
                emailInput.value = "";
            }
        }
        if (subjectInput) {
            if (data.subject) {
                subjectInput.value = data.subject;
            } else {
                subjectInput.value = "";
            }
        }
        if (companyInput) {
            if (data.companyName) {
                companyInput.value = data.companyName;
            } else {
                companyInput.value = "";
            }
        }
        if (messageInput) {
            if (data.message) {
                messageInput.value = data.message;
            } else {
                messageInput.value = "";
            }
        }
    }

    function saveData() {
        let nameValue = "";
        let emailValue = "";
        let subjectValue = "";
        let companyValue = "";
        let messageValue = "";
        if (nameInput) {
            nameValue = nameInput.value;
        } else {
            nameValue = "";
        }
        if (emailInput) {
            emailValue = emailInput.value;
        } else {
            emailValue = "";
        }
        if (subjectInput) {
            subjectValue = subjectInput.value;
        } else {
            subjectValue = "";
        }
        if (companyInput) {
            companyValue = companyInput.value;
        } else {
            companyValue = "";
        }
        if (messageInput) {
            messageValue = messageInput.value;
        } else {
            messageValue = "";
        }
        const currentData = {
            userName: nameValue,
            userEmail: emailValue,
            subject: subjectValue,
            companyName: companyValue,
            message: messageValue
        };
        localStorage.setItem(key, JSON.stringify(currentData));
    }

    btnCheck.addEventListener("click", function (e) {
        e.preventDefault();
        if (nameInput.value) {
            outName.textContent = "Name: " + nameInput.value;
        } else {
            outName.textContent = "Please enter your name";
        }
        if (emailInput.value) {
            if (emailRegex.test(emailInput.value)) {
                outEmail.textContent = "Email: " + emailInput.value;
            } else {
                alert("Некоректний email");
                outEmail.textContent = "Please correct your email";
            }
        } else {
            outEmail.textContent = "Please enter your email";
        }
        if (subjectInput.value) {
            outSubject.textContent = "Subject: " + subjectInput.value;
        } else {
            outSubject.textContent = "Please enter your subject";
        }
        if (companyInput.value) {
            outCompany.textContent = "Company name: " + companyInput.value;
        } else {
            outCompany.textContent = "Please enter company name";
        }
        if (messageInput.value) {
            outMessage.textContent = "Message: " + messageInput.value;
        }
        popupSend.style.opacity = "1";
        popupSend.style.pointerEvents = "auto";
        black.classList.add('di-block');
    });

    if (btnSend) {
        btnSend.addEventListener("click", function () {
            saveData();
        });
    }
}

correct.addEventListener("click", closeSend);
black.addEventListener("click", closeSend);
crossSend.addEventListener("click", closeSend);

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
  if (window.scrollY > 50) {
    header.classList.add("scrolled");
    header.classList.remove("header");
    header.style.boxSizing = "border-box";
    if (window.innerWidth < 1200) {
        header.style.padding = "20rem 5%";
    } else if (window.innerWidth < 1920) {
        header.style.padding = "20rem 8%";
    } else {
        header.style.padding = "20rem 12.5%";
    }
  } else {
    header.classList.remove("scrolled");
    header.classList.add("header");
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

const prev1 = document.querySelector(".greyBox");
const next1 = document.querySelector(".greyBox2");
const menBox = document.querySelector(".men");
const menLine = document.querySelector(".menWrapper");
const menCards = Array.from(document.querySelectorAll(".menWrapper > div"));

const menGap = 40;
let menStep = 0;
let menRun = false;

function menShow() {
    if (window.innerWidth <= 500) {
        return 1;
    }
    if (window.innerWidth <= 750) {
        return 2;
    }
    if (window.innerWidth <= 1000) {
        return 3;
    }
    return 4;
}

function menSize() {
    const count = menShow();
    const one = (menBox.clientWidth - menGap * (count - 1)) / count;
    const all = Array.from(menLine.children);

    for (let i = 0; i < all.length; i++) {
        all[i].style.width = one + "px";
        all[i].style.flexShrink = "0";
    }

    menStep = one + menGap;
}

function getOrderedCards() {
    return Array.from(menLine.children).sort(function (a, b) {
        return Number(a.style.order) - Number(b.style.order);
    });
}

function syncOrders(list) {
    for (let i = 0; i < list.length; i++) {
        list[i].style.order = i;
    }
}

function moveMenNext() {
    if (menRun === false) {
        menRun = true;

        const ordered = getOrderedCards();
        const first = ordered[0];
        const clone = first.cloneNode(true);
        clone.style.order = ordered.length;
        menLine.appendChild(clone);
        menSize();

        menLine.style.transition = "transform .5s";
        menLine.style.transform = "translateX(" + -menStep + "px)";

        setTimeout(function () {
            clone.remove();

            const updated = getOrderedCards();
            const moved = updated.shift();
            updated.push(moved);
            syncOrders(updated);

            menLine.style.transition = "none";
            menLine.style.transform = "translateX(0px)";
            menLine.offsetWidth;

            menRun = false;
        }, 500);
    }
}

function moveMenPrev() {
    if (menRun === false) {
        menRun = true;

        const ordered = getOrderedCards();
        const last = ordered[ordered.length - 1];
        const clone = last.cloneNode(true);
        clone.style.order = -1;
        menLine.appendChild(clone);
        menSize();

        menLine.style.transition = "none";
        menLine.style.transform = "translateX(" + -menStep + "px)";
        menLine.offsetWidth;

        menLine.style.transition = "transform .5s";
        menLine.style.transform = "translateX(0px)";

        setTimeout(function () {
            clone.remove();

            const updated = getOrderedCards();
            const moved = updated.pop();
            updated.unshift(moved);
            syncOrders(updated);

            menLine.style.transition = "none";
            menLine.style.transform = "translateX(0px)";
            menLine.offsetWidth;

            menRun = false;
        }, 500);
    }
}

menSize();

window.addEventListener("resize", function () {
    menSize();
});

prev1.addEventListener("click", function (e) {
    e.preventDefault();
    moveMenPrev();
});

next1.addEventListener("click", function (e) {
    e.preventDefault();
    moveMenNext();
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
    const one = (box.clientWidth - 60 * (count - 1)) / count;
    const all = document.querySelectorAll(".fonts .pictures img");
    for (let i = 0; i < all.length; i++) {
        all[i].style.width = one + "px";
    }
    wide = (one + 60) * pics.length;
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
const noti = document.querySelector(".not")
const notiText = document.querySelector(".not p")

function getTotalCount() {
    let totalCount = 0;
    cardItems.forEach((item) => {
        totalCount += Number(item.querySelector(".num").textContent);
    });
    return totalCount;
}

function updateNotiCount() {
    const totalCount = getTotalCount();
    if (totalCount > 0) {
        notiText.textContent = totalCount;
    } else {
        notiText.textContent = 0;
    }
}

function saveCart() {
    const list = []
    cardItems.forEach((item) => {
        list.push(Number(item.querySelector(".num").textContent))
    })
    localStorage.setItem("cart", JSON.stringify(list))
}

function loadCart() {
    const list = JSON.parse(localStorage.getItem("cart"))
    if (!list) return
    cardItems.forEach((item, i) => {
        item.querySelector(".num").textContent = list[i]
    })
}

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
    updateNotiCount()
    saveCart()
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
        notiText.textContent = "+1";
        setTimeout(function() {
            updateNotiCount();
        }, 2000);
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
        if ((Number(num.textContent) - 1) >= 1) {
            num.textContent = Number(num.textContent) - 1;
            updateTotal()
        }
    })

    item.querySelector(".delete").addEventListener("click", function (e) {
        e.preventDefault()
        num.textContent = 0
        item.style.display = "none";
        updateTotal()
    })
})

loadCart()
updateTotal()

const orderBtn = document.querySelector(".orderBtn");

if (orderBtn) {
    orderBtn.addEventListener("click", function (e) {
        e.preventDefault();

        let lines = [];
        let total = 0;

        for (let i = 0; i < cardItems.length; i = i + 1) {
            const item = cardItems[i];
            const count = Number(item.querySelector(".num").textContent);

            if (count > 0) {
                const text = item.querySelector(".cost1").textContent.trim();
                const parts = text.split(" - ");
                const title = parts[0];
                const price = getPrice(item);
                const sum = count * price;

                total = total + sum;
                lines.push(title + " - " + count + " - $" + sum);
            }
        }

        if (lines.length > 0) {
            const data = new FormData();
            data.append("order", lines.join("\n"));
            data.append("total", "$" + total);

            fetch("http://localhost/startup/src/order.php", {
                method: "POST",
                body: data
            });

            localStorage.removeItem("cart");

            for (let i = 0; i < cardItems.length; i = i + 1) {
                const num = cardItems[i].querySelector(".num");
                if (num) {
                    num.textContent = 0;
                }
            }

            updateTotal();
        }
    });
}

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