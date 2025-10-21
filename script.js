const menu = document.querySelector(".menu")


const button = document.querySelector(".ri-menu-2-line")

const removebtn = document.querySelector(".ri-close-large-line")


button.addEventListener("click", function () {
    menu.classList.add("show");

})


removebtn.addEventListener("click", function () {
    menu.classList.remove("show");
})




const boxes = document.querySelectorAll(".boxs");

boxes.forEach((box) => {
    const btn = box.querySelector(".box-row");
    const boxshow = box.querySelector(".faq-pg");
    const changeboxtext = box.querySelector(".box-text span");
    const downarrow = box.querySelector(".ri-arrow-down-s-line");
    const uparrow = box.querySelector(".ri-arrow-up-s-line");

    uparrow.style.display = "none";

    let isModified = false;

    btn.addEventListener("click", function () {
        if (isModified) {
            boxshow.classList.remove("show-faq");
            boxshow.classList.remove('showBox');
            btn.style.backgroundColor = "";
            btn.style.boxShadow = "";
            downarrow.style.color = "";
            changeboxtext.style.color = "";
            uparrow.style.display = "none";
            downarrow.style.display = "block";
            isModified = false;
        } else {
            // Apply new styles
            boxshow.classList.add("show-faq");
            boxshow.classList.add('showBox');
            btn.style.backgroundColor = "#ff4c30";
            btn.style.boxShadow = "0px 4px 10px #ff4c3066";
            changeboxtext.style.color = "white";
            uparrow.style.color = "white"
            uparrow.style.display = "block";
            downarrow.style.display = "none";
            isModified = true;
        }
    });
});


var swiper = new Swiper(".mySwiper", {
    slidesPerView: 2,
    spaceBetween: 30,

    loop: true,
    autoplay: {
        delay: 1500,
    },

    breakpoints: {
        1000: {
            slidesPerView: 2,
            spaceBetween: 20,
        },
        900: {
            slidesPerView: 1,
            spaceBetween: 10,
        },
        768: {
            slidesPerView: 1,
            spaceBetween: 20,
        },
        500: {
            slidesPerView: 1,
            spaceBetween: 10,
        }
    }

});