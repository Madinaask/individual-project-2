// ждем пока страница загрузится
document.addEventListener("DOMContentLoaded", function () {

  // ---СЛАЙДЕР ---
  var track = document.querySelector(".slider-track");
  var slides = document.querySelectorAll(".slider-slide");
  var prevBtn = document.querySelector(".slider-prev");
  var nextBtn = document.querySelector(".slider-next");
  var dot1 = document.querySelector(".slider-dots").children[0];
  var dot2 = document.querySelector(".slider-dots").children[1];
  var dot3 = document.querySelector(".slider-dots").children[2];
  var currentSlide = 0;
  var totalSlides = 3; // у нас 3 слайда

  console.log("слайдер загружен, слайдов: " + totalSlides);

  // переключаем слайд
  function goToSlide(n) {
    currentSlide = n;
    track.style.transform = "translateX(-" + (currentSlide * 100) + "%)";

    // точки
    dot1.classList.remove("active");
    dot2.classList.remove("active");
    dot3.classList.remove("active");

    if (currentSlide == 0) {
      dot1.classList.add("active");
    }
    if (currentSlide == 1) {
      dot2.classList.add("active");
    }
    if (currentSlide == 2) {
      dot3.classList.add("active");
    }
  }

  nextBtn.addEventListener("click", function () {
    currentSlide = currentSlide + 1;
    if (currentSlide > 2) {
      currentSlide = 0;
    }
    goToSlide(currentSlide);
  });

  prevBtn.addEventListener("click", function () {
    currentSlide = currentSlide - 1;
    if (currentSlide < 0) {
      currentSlide = 2;
    }
    goToSlide(currentSlide);
  });

  // клик по точкам
  dot1.addEventListener("click", function () { goToSlide(0) });
  dot2.addEventListener("click", function () { goToSlide(1) });
  dot3.addEventListener("click", function () { goToSlide(2) });

  // пробовал сделать автопереключение но оно конфликтует с кнопками
  // setInterval(function() {
  //   currentSlide = currentSlide + 1;
  //   if(currentSlide > 2) { currentSlide = 0; }
  //   goToSlide(currentSlide);
  //   console.log("авто слайд: " + currentSlide);
  // }, 5000);


  // ---КНОПКИ ПОДРОБНЕЕ ---
  var btns = document.querySelectorAll(".course-btn");
  for (var i = 0; i < btns.length; i++) {
    btns[i].addEventListener("click", function () {
      document.getElementById("enrollment").scrollIntoView({ behavior: "smooth" });
    })
  }


  // ---ФОРМА ---
  var form = document.getElementById("enrollment-form");
  var successMsg = document.getElementById("form-success");

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    successMsg.classList.remove("show");

    var isValid = true;

    // имя
    var name = document.getElementById("name");
    var nameErr = document.getElementById("name-error");
    if (name.value.trim() == "") {
      nameErr.textContent = "Введите ваше имя";
      name.classList.add("error");
      isValid = false;
    } else if (name.value.trim().length < 2) {
      nameErr.textContent = "Имя должно содержать минимум 2 символа";
      name.classList.add("error");
      isValid = false;
    } else {
      nameErr.textContent = "";
      name.classList.remove("error");
    }

    // проверяем телефон
    var phone = document.getElementById("phone");
    var phoneErr = document.getElementById("phone-error");
    if (phone.value == "") {
      phoneErr.textContent = "Введите телефон";
      phone.classList.add("error");
      isValid = false;
    } else if (phone.value.length < 10) {
      phoneErr.textContent = "Номер телефона должен содержать минимум 10 символов";
      phone.classList.add("error");
      isValid = false;
    } else {
      phoneErr.textContent = "";
      phone.classList.remove("error");
    }

    // email
    var email = document.getElementById("email");
    var emailErr = document.getElementById("email-error");
    if (email.value.trim() == "") {
      emailErr.textContent = "Введите email"
      email.classList.add("error");
      isValid = false;
    } else if (email.value.indexOf("@") == -1 || email.value.indexOf(".") == -1) {
      emailErr.textContent = "Введите корректный email"
      email.classList.add("error");
      isValid = false;
    } else {
      emailErr.textContent = ""
      email.classList.remove("error");
    }

    var course = document.getElementById("course");
    var courseErr = document.getElementById("course-error");
    if (course.value == "") {
      courseErr.textContent = "Выберите курс";
      course.classList.add("error");
      isValid = false;
    } else {
      courseErr.textContent = "";
      course.classList.remove("error");
    }

    // если все ок
    if (isValid == true) {
      successMsg.classList.add("show");
      form.reset();
      // чистим
      nameErr.textContent = "";
      phoneErr.textContent = "";
      emailErr.textContent = "";
      courseErr.textContent = "";
    }
  });


  // ---НАВИГАЦИЯ ---
  var navLinks = document.querySelectorAll(".nav-link");

  // плавная прокрутка при клике
  for (var i = 0; i < navLinks.length; i++) {
    navLinks[i].addEventListener("click", function (e) {
      var href = this.getAttribute("href");
      if (href.startsWith("#")) {
        e.preventDefault();
        var section = document.querySelector(href);
        if (section) {
          section.scrollIntoView({ behavior: "smooth" });
        }
        // меняем active
        for (var j = 0; j < navLinks.length; j++) {
          navLinks[j].classList.remove("active");
        }
        this.classList.add("active");
      }
    });
  }

  // когда скроллим меняем active ссылку
  window.addEventListener("scroll", function () {
    var heroSection = document.getElementById("hero");
    var coursesSection = document.getElementById("courses");
    var enrollSection = document.getElementById("enrollment");
    var faqSection = document.getElementById("faq");
    var contactsSection = document.getElementById("contacts");
    var y = window.scrollY + 150;

    // убираем active у всех
    for (var j = 0; j < navLinks.length; j++) {
      navLinks[j].classList.remove("active");
    }

    if (y >= contactsSection.offsetTop) {
      document.querySelector('a[href="#contacts"]').classList.add("active");
    } else if (y >= faqSection.offsetTop) {
      document.querySelector('a[href="#faq"]').classList.add("active");
    } else if (y >= enrollSection.offsetTop) {
      document.querySelector('a[href="#enrollment"]').classList.add("active");
    } else if (y >= coursesSection.offsetTop) {
      document.querySelector('a[href="#courses"]').classList.add("active");
    } else {
      document.querySelector('a[href="#hero"]').classList.add("active");
    }
  });


  // ---FAQ ---
  var faqBtns = document.querySelectorAll(".faq-question");

  for (var i = 0; i < faqBtns.length; i++) {
    faqBtns[i].addEventListener("click", function () {
      var item = this.parentElement; // получаем faq-item
      var wasActive = item.classList.contains("active");

      // закрываем все
      var allFaq = document.querySelectorAll(".faq-item");
      for (var j = 0; j < allFaq.length; j++) {
        allFaq[j].classList.remove("active");
      }

      // если был закрыт - открываем
      if (wasActive == false) {
        item.classList.add("active");
      }
    });
  }

});
