
document.addEventListener("DOMContentLoaded", () => {

    // GOOGLE APPS SCRIPT WEB APP URL
    const API_URL = "https://script.google.com/macros/s/AKfycbwJlIqlLrRoEwFxTEqVLcuTMcrQXzxEqwN3ImhXmIW6C1Hd7_cJIsf8Che6ZHi47TcM/exec";

    // TRANSLATIONS
    const translations = {
        hy: {
            navHome: "Գլխավոր",
            navAbout: "Մեր մասին",
            navServices: "Ծառայություններ",
            navGallery: "Աշխատանքներ",
            navBooking: "Գրանցում",
            navContact: "Կապ",
            bookNow: "Գրանցվել",

            heroEyebrow: "NAIL STUDIO · YEREVAN",
            heroTitle: "Գեղեցկությունը<br>սկսվում է <em>մանրուքներից</em>",
            heroText: "Խնամք, նրբագեղություն և գեղեցիկ եղունգներ՝ յուրաքանչյուր այցի ընթացքում։",
            heroButton: "Ամրագրել այցը",
            heroNote: "YOUR BEAUTY, OUR PASSION",
            heroSideText: "ԳԵՂԵՑԿՈՒԹՅՈՒՆ՝ ՅՈՒՐԱՔԱՆՉՅՈՒՐ ՄԱՆՐՈՒՔՈՒՄ",
            scrollDown: "Շարունակիր ներքև",
            heroSideTextMobile: "ԳԵՂԵՑԿՈՒԹՅՈՒՆ՝ ՅՈՒՐԱՔԱՆՉՅՈՒՐ ՄԱՆՐՈՒՔՈՒՄ",

            aboutEyebrow: "ABOUT THE STUDIO",
            aboutTitle: "Գեղեցկություն՝<br>ուշադրությամբ <em>դեպի քեզ</em>",
            aboutText: "NAILS BY ANNA-ում յուրաքանչյուր այց առանձնահատուկ է։ Մենք կարևորում ենք մաքրությունը, որակը և անհատական մոտեցումը։ Մեր նպատակն է, որ դու հեռանաս ոչ միայն գեղեցիկ եղունգներով, այլև հաճելի զգացողությամբ։",
            aboutLink: "Ծանոթանալ ծառայություններին",

            servicesEyebrow: "WHAT WE OFFER",
            servicesTitle: "Մեր <em>ծառայությունները</em>",
            servicesText: "Խնամք, որը սկսվում է մանրուքներից։",
            service1: "Գել լաք",
            service1Desc: "Կոկիկ և երկարատև ծածկույթ։",
            service2: "Լիցք",
            service2Desc: "Եղունգների ձևի և ծածկույթի թարմացում։",
            service3: "Ոտնահարդարում",
            service3Desc: "Խնամված և գեղեցիկ ոտքեր։",
            service4: "Չիստկա",
            service4Desc: "Եղունգների մաքուր և նուրբ խնամք։",
            service1Option: "Գել լաք — 4,000 ֏",
            service2Option: "Լիցք — 7,000 ֏",
            service3Option: "Ոտնահարդարում — 5,000 ֏",
            service4Option: "Եղունգների մաքրում — 2,000 ֏",

            galleryEyebrow: "OUR WORK",
            galleryTitle: "Գեղեցկությունը՝ <em>մեր աշխատանքներում</em>",

            bookingEyebrow: "BOOK YOUR VISIT",
            bookingTitle: "Քո գեղեցիկ այցը<br>սկսվում է <em>այստեղից</em>",
            bookingText: "Ընտրիր ծառայությունը, հարմար օրը և ազատ ժամը։ Ամրագրումից հետո ընտրված ժամը այլևս հասանելի չի լինի։",
            bookingNote: "Ամրագրումը հաստատվում է առցանց։",
            formTitle: "ԱՄՐԱԳՐԵԼ ԱՅՑ",
            nameLabel: "Անուն և ազգանուն",
            namePlaceholder: "Քո անունը",
            phoneLabel: "Հեռախոսահամար",
            serviceLabel: "Ծառայություն",

            chooseService: "Ընտրել ծառայությունը",
            dateLabel: "Ամսաթիվ",
            timeLabel: "Ազատ ժամ",
            chooseDateFirst: "Նախ ընտրիր ամսաթիվը",
            chooseTime: "Ընտրել ժամը",
            noSlots: "Այս օրը ազատ ժամեր չկան։",
            loadingSlots: "Ստուգում ենք ազատ ժամերը...",
            slotsError: "Չհաջողվեց բեռնել ժամերը։ Փորձիր կրկին։",
            selectDate: "Ընտրիր ամսաթիվը՝ ազատ ժամերը տեսնելու համար։",
            selectService: "Նախ ընտրիր ծառայությունը։",
            submitBooking: "Հաստատել ամրագրումը",
            formDisclaimer: "Ամրագրելով՝ դու համաձայնում ես, որ քեզ հետ կապ հաստատեն այցը հաստատելու համար։",
            bookingSuccess: "Քո ամրագրումն ընդունված է։ Շնորհակալություն։",
            bookingError: "Ամրագրումը չհաջողվեց։ Խնդրում ենք փորձել կրկին։",
            slotTaken: "Այս ժամը արդեն զբաղված է։ Ընտրիր մեկ այլ ժամ։",
            invalidForm: "Խնդրում ենք լրացնել բոլոր դաշտերը։",

            contactEyebrow: "GET IN TOUCH",
            contactTitle: "Սպասում ենք <em>քեզ</em>",
            contactLocation: "Հասցե",
            contactInstagram: "Instagram",
            footerText: "Բոլոր իրավունքները պաշտպանված են։"
        },

        ru: {
            navHome: "Главная",
            navAbout: "О нас",
            navServices: "Услуги",
            navGallery: "Работы",
            navBooking: "Запись",
            navContact: "Контакты",
            bookNow: "Записаться",

            heroEyebrow: "NAIL STUDIO · YEREVAN",
            heroTitle: "Красота<br>начинается <em>с деталей</em>",
            heroText: "Уход, элегантность и красивые ногти во время каждого визита.",
            heroButton: "Записаться",
            heroNote: "YOUR BEAUTY, OUR PASSION",

            aboutEyebrow: "О СТУДИИ",
            aboutTitle: "Красота с<br><em>заботой о тебе</em>",
            aboutText: "В NAILS BY ANNA каждый визит особенный. Мы ценим чистоту, качество и индивидуальный подход. Наша цель — чтобы ты уходила не только с красивыми ногтями, но и с приятными впечатлениями.",
            aboutLink: "Посмотреть услуги",

            servicesEyebrow: "НАШИ УСЛУГИ",
            servicesTitle: "Наши <em>услуги</em>",
            servicesText: "Уход, который начинается с деталей.",
            service1: "Гель-лак",
            service1Desc: "Аккуратное и стойкое покрытие.",
            service2: "Коррекция",
            service2Desc: "Обновление формы и покрытия ногтей.",
            service3: "Педикюр",
            service3Desc: "Бережный уход за стопами и ногтями.",
            service4: "Чистка",
            service4Desc: "Чистый и бережный уход за ногтями.",
            service1Option: "Гель-лак — 4 000 ֏",
            service2Option: "Коррекция — 7 000 ֏",
            service3Option: "Педикюр — 5 000 ֏",
            service4Option: "Чистка ногтей — 2 000 ֏",

            galleryEyebrow: "НАШИ РАБОТЫ",
            galleryTitle: "Красота в <em>наших работах</em>",

            bookingEyebrow: "ЗАПИШИСЬ НА ВИЗИТ",
            bookingTitle: "Твой красивый визит<br>начинается <em>здесь</em>",
            bookingText: "Выбери услугу, удобную дату и свободное время. После записи выбранное время станет недоступным для других клиентов.",
            bookingNote: "Запись подтверждается онлайн.",
            formTitle: "ЗАПИСАТЬСЯ",
            nameLabel: "Имя и фамилия",
            namePlaceholder: "Твоё имя",
            phoneLabel: "Номер телефона",
            serviceLabel: "Услуга",
            chooseService: "Выбрать услугу",
            dateLabel: "Дата",
            timeLabel: "Свободное время",
            chooseDateFirst: "Сначала выбери дату",
            chooseTime: "Выбрать время",
            noSlots: "На этот день свободного времени нет.",
            loadingSlots: "Проверяем свободное время...",
            slotsError: "Не удалось загрузить время. Попробуй ещё раз.",
            selectDate: "Выбери дату, чтобы увидеть свободное время.",
            selectService: "Сначала выбери услугу.",
            submitBooking: "Подтвердить запись",
            formDisclaimer: "Отправляя заявку, ты соглашаешься на то, что с тобой свяжутся для подтверждения записи.",
            bookingSuccess: "Твоя запись принята. Спасибо!",
            bookingError: "Не удалось оформить запись. Попробуй ещё раз.",
            slotTaken: "Это время уже занято. Выбери другое.",
            invalidForm: "Пожалуйста, заполни все поля.",

            contactEyebrow: "СВЯЗАТЬСЯ С НАМИ",
            contactTitle: "Будем рады <em>тебе</em>",
            contactLocation: "Адрес",
            contactInstagram: "Instagram",
            footerText: "Все права защищены."
        },

        en: {
            navHome: "Home",
            navAbout: "About",
            navServices: "Services",
            navGallery: "Our Work",
            navBooking: "Booking",
            navContact: "Contact",
            bookNow: "Book Now",

            heroEyebrow: "NAIL STUDIO · YEREVAN",
            heroTitle: "Beauty<br>begins <em>with details</em>",
            heroText: "Care, elegance and beautiful nails with every visit.",
            heroButton: "Book an Appointment",
            heroNote: "YOUR BEAUTY, OUR PASSION",

            aboutEyebrow: "ABOUT THE STUDIO",
            aboutTitle: "Beauty with<br><em>care for you</em>",
            aboutText: "At NAILS BY ANNA, every visit is special. We value cleanliness, quality and a personal approach. Our goal is for you to leave not only with beautiful nails, but also with a lovely experience.",
            aboutLink: "Explore our services",

            servicesEyebrow: "WHAT WE OFFER",
            servicesTitle: "Our <em>services</em>",
            servicesText: "Care that begins with the details.",
            service1: "Gel Polish",
            service1Desc: "A neat and long-lasting finish.",
            service2: "Nail Refill",
            service2Desc: "Refreshing nail shape and coverage.",
            service3: "Pedicure",
            service3Desc: "Beautifully cared-for feet.",
            service4: "Nail Cleaning",
            service4Desc: "Clean and gentle nail care.",
            service1Option: "Gel Polish — 4,000 ֏",
            service2Option: "Nail Refill — 7,000 ֏",
            service3Option: "Pedicure — 5,000 ֏",
            service4Option: "Nail Cleaning — 2,000 ֏",

            galleryEyebrow: "OUR WORK",
            galleryTitle: "Beauty in <em>every detail</em>",

            bookingEyebrow: "BOOK YOUR VISIT",
            bookingTitle: "Your beautiful visit<br>starts <em>here</em>",
            bookingText: "Choose your service, preferred date and available time. Once booked, the selected time will no longer be available to other clients.",
            bookingNote: "Your booking is submitted online.",
            formTitle: "BOOK AN APPOINTMENT",
            nameLabel: "Full Name",
            namePlaceholder: "Your name",
            phoneLabel: "Phone Number",
            serviceLabel: "Service",
            chooseService: "Choose a service",
            dateLabel: "Date",
            timeLabel: "Available Time",
            chooseDateFirst: "Choose a date first",
            chooseTime: "Choose a time",
            noSlots: "No available times on this date.",
            loadingSlots: "Checking available times...",
            slotsError: "Could not load available times. Please try again.",
            selectDate: "Choose a date to see available times.",
            selectService: "Please choose a service first.",
            submitBooking: "Confirm Booking",
            formDisclaimer: "By booking, you agree to be contacted to confirm your appointment.",
            bookingSuccess: "Your booking has been received. Thank you!",
            bookingError: "Booking failed. Please try again.",
            slotTaken: "This time has already been booked. Please choose another.",
            invalidForm: "Please complete all fields.",

            contactEyebrow: "GET IN TOUCH",
            contactTitle: "We look forward to <em>seeing you</em>",
            contactLocation: "Location",
            contactInstagram: "Instagram",
            footerText: "All rights reserved."
        }
    };

    let currentLang = localStorage.getItem("annaLanguage") || "hy";

if (!translations[currentLang]) {
    currentLang = "hy";
}

    function setLanguage(lang) {
        if (!translations[lang]) return;

        currentLang = lang;
        localStorage.setItem("annaLanguage", lang);
        document.documentElement.lang = lang;

        document.querySelectorAll("[data-i18n]").forEach(element => {
            const key = element.dataset.i18n;
            if (translations[lang][key]) {
                element.innerHTML = translations[lang][key];
            }
        });

        document.querySelectorAll("[data-i18n-placeholder]").forEach(element => {
            const key = element.dataset.i18nPlaceholder;
            if (translations[lang][key]) {
                element.placeholder = translations[lang][key];
            }
        });

        document.querySelectorAll(".lang-btn").forEach(button => {
            button.classList.toggle("active", button.dataset.lang === lang);
        });

        updateTimePlaceholder();
    }

    document.querySelectorAll(".lang-btn").forEach(button => {
        button.addEventListener("click", () => {
            setLanguage(button.dataset.lang);
        });
    });

    function t(key) {
        return translations[currentLang][key] || key;
    }

    // PRELOADER
    const preloader = document.querySelector(".preloader");

    window.addEventListener("load", () => {
    setTimeout(() => {
        preloader?.classList.add("hide");
    }, 3000);
});

    
// MOBILE MENU + ACCESSIBILITY
const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

function closeMenu() {
    nav.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open menu");
}

function openMenu() {
    nav.classList.add("active");
    menuToggle.setAttribute("aria-expanded", "true");
    menuToggle.setAttribute("aria-label", "Close menu");
}

menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";

    if (isOpen) {
        closeMenu();
    } else {
        openMenu();
    }
});

nav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", closeMenu);
});

// Close menu with Escape key
document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        closeMenu();
    }
});


    // HEADER SCROLL
    const header = document.querySelector(".header");

    window.addEventListener("scroll", () => {
        header.classList.toggle("scrolled", window.scrollY > 50);
    });

    // SCROLL REVEAL
    const revealObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    document.querySelectorAll(".reveal").forEach(element => {
        revealObserver.observe(element);
    });

    // FOOTER YEAR
    document.getElementById("year").textContent = new Date().getFullYear();

    // BOOKING
    const form = document.getElementById("bookingForm");
    const dateInput = document.getElementById("bookingDate");
    const timeSelect = document.getElementById("bookingTime");
    const message = document.getElementById("formMessage");
    const availabilityMessage = document.getElementById("availabilityMessage");
    const submitBtn = document.getElementById("submitBtn");

    const today = new Date();
    const localToday = [
        today.getFullYear(),
        String(today.getMonth() + 1).padStart(2, "0"),
        String(today.getDate()).padStart(2, "0")
    ].join("-");

    dateInput.min = localToday;

    function updateTimePlaceholder() {
        if (!timeSelect.value) {
            timeSelect.innerHTML = `<option value="">${t("chooseDateFirst")}</option>`;
        }
    }

   
// LOAD AVAILABLE TIMES

let slotsRequestId = 0;

async function loadAvailableTimes() {
    const requestId = ++slotsRequestId;

    const selectedDate = dateInput.value;
    const selectedService = document.getElementById("service").value;

    timeSelect.disabled = true;
    timeSelect.innerHTML = `<option value="">${t("loadingSlots")}</option>`;
    timeSelect.value = "";
    availabilityMessage.textContent = "";
    message.textContent = "";
    message.className = "form-message";

    if (!selectedDate) {
        updateTimePlaceholder();
        availabilityMessage.textContent = t("selectDate");
        return;
    }

    if (!selectedService) {
        timeSelect.innerHTML = `<option value="">${t("chooseTime")}</option>`;
        availabilityMessage.textContent = t("selectService");
        return;
    }

    if (!API_URL.startsWith("https://")) {
        timeSelect.innerHTML = `<option value="">${t("slotsError")}</option>`;
        availabilityMessage.textContent = "API URL is not configured.";
        return;
    }

    const serviceIds = {
        "gel-polish": "GEL01",
        "nail-refill": "REF01",
        "pedicure": "PED01",
        "nail-cleaning": "CLE01"
    };

    const serviceId = serviceIds[selectedService];

    if (!serviceId) {
        timeSelect.innerHTML = `<option value="">${t("slotsError")}</option>`;
        availabilityMessage.textContent = t("slotsError");
        return;
    }

    try {
        const response = await fetch(
            `${API_URL}?action=slots&date=${encodeURIComponent(selectedDate)}&serviceId=${encodeURIComponent(serviceId)}`
        );

        const data = await response.json();

        // Ignore outdated responses
        if (requestId !== slotsRequestId) return;

        if (!data.success || !Array.isArray(data.slots)) {
            throw new Error("Could not load slots");
        }

        timeSelect.innerHTML = `<option value="">${t("chooseTime")}</option>`;

        if (data.slots.length === 0) {
            timeSelect.innerHTML = `<option value="">${t("noSlots")}</option>`;
            availabilityMessage.textContent = t("noSlots");
            return;
        }

        data.slots.forEach(time => {
            const option = document.createElement("option");
            option.value = time;
            option.textContent = time;
            timeSelect.appendChild(option);
        });

        timeSelect.disabled = false;

    } catch (error) {
        if (requestId !== slotsRequestId) return;

        console.error("Slots loading error:", error);
        timeSelect.innerHTML = `<option value="">${t("slotsError")}</option>`;
        availabilityMessage.textContent = t("slotsError");
    }
}


    dateInput.addEventListener("change", loadAvailableTimes);
    document.getElementById("service").addEventListener("change", loadAvailableTimes);
    // SUBMIT BOOKING
    form.addEventListener("submit", async event => {
        event.preventDefault();

        message.textContent = "";
        message.className = "form-message";

        const name = document.getElementById("clientName").value.trim();
        const phone = document.getElementById("clientPhone").value.trim();
        const service = document.getElementById("service").value;
        const date = dateInput.value;
        const time = timeSelect.value;

        if (!name || !phone || !service || !date || !time) {
            message.textContent = t("invalidForm");
            message.classList.add("error");
            return;
        }

        if (!API_URL.startsWith("https://")) {
            message.textContent = t("bookingError");
            message.classList.add("error");
            return;
        }

        const serviceNames = {
            "gel-polish": "Gel Polish",
            "nail-refill": "Nail Refill",
            "pedicure": "Pedicure",
            "nail-cleaning": "Nail Cleaning"
        };

        const booking = {
            name,
            phone,
            service: serviceNames[service],
            date,
            time,
            language: currentLang
        };

        submitBtn.disabled = true;
        submitBtn.style.opacity = ".6";

        const buttonText = submitBtn.querySelector("span");
        const originalButtonText = buttonText.textContent;
        buttonText.textContent = "…";

        try {
            const response = await fetch(API_URL, {
                method: "POST",
                headers: {
                    "Content-Type": "text/plain;charset=utf-8"
                },
                body: JSON.stringify(booking)
            });

            const result = await response.json();

            if (!result.success) {
                if (result.code === "SLOT_TAKEN") {
    await loadAvailableTimes();
    message.textContent = t("slotTaken");
    message.classList.add("error");
} else {
                    throw new Error(result.message || "Booking failed");
                }
                return;
            }

            message.textContent = t("bookingSuccess");
            message.classList.add("success");

            form.reset();
            dateInput.min = localToday;
            timeSelect.disabled = true;
            updateTimePlaceholder();

        } catch (error) {
            console.error(error);
            message.textContent = t("bookingError");
            message.classList.add("error");
        } finally {
            submitBtn.disabled = false;
            submitBtn.style.opacity = "1";
            buttonText.textContent = originalButtonText;
        }
    });

    // INITIAL LANGUAGE
    setLanguage(currentLang);

});
