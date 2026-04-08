

// Открытие ссылок

function openLink(url){

window.open(url, "_blank")

}



// Плавный скролл к контактам

function scrollToContacts(){

document.getElementById("contacts")
.scrollIntoView({behavior:"smooth"})

}



// Анимация появления блоков

const observer = new IntersectionObserver(entries => {

entries.forEach(entry => {

if(entry.isIntersecting){

entry.target.classList.add("show")

}

})

})


document.querySelectorAll(".hidden").forEach(el => {

observer.observe(el)

})