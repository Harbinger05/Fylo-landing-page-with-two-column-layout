const form = document.querySelectorAll("form")

form.forEach((mailForm) => {
    mailForm.addEventListener("submit", (e) => {
        e.preventDefault()

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        const email = mailForm.querySelector(".email-input");
        const error = mailForm.querySelector(".error");

        if (!emailPattern.test(email.value)) {
            email.classList.add("red-border");
            error.style.display = "block";
        }
        else {
            email.classList.remove("red-border");
            error.style.display = "none";
            email.value = "";
        }
    })
})