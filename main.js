const navMenu = document.querySelector('.nav__menu')
const navOpen = document.querySelector('.nav__open')
const navClose = document.querySelector('.nav__close')


navOpen.addEventListener('click', () =>{
    navMenu.style.display ='flex'
    navClose.style.display ='flex'
    navOpen.style.display ='none'
})

navClose.addEventListener('click', () =>{
    navMenu.style.display ='none'
    navClose.style.display ='none'
    navOpen.style.display ='flex'
})



const faqs = document.querySelectorAll('.faq')
    faqs.forEach(faq => {
        faq.addEventListener('click', () =>{
            faq.classList.toggle('show')
            if (faq.classList.contains('show')){
                faq.querySelector('i').className = "uil uil-angle-up"
            }else{
                faq.querySelector('i').className = "uil uil-angle-down"
            }
        })
        
    });