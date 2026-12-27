let images = ["https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcShGMN3lTzgfIJJ5-lBPQMoxTpLxStMwnhmpkKilMX6OQ&s=10",
    "https://miro.medium.com/1*P9FG-Kp5hBQNIAQf7DSBMA.jpeg",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTAgPhQhrOMzsiepHIDayLTUeC025QfwZYhtdkFhfj5fg&s=10",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQWuy-e0Ko5hskzThWyy2xBeJm15o65mE31XEo2V8OUkA&s=10",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQxZ4kqrI81_IsfQT73S7sIPt9sLmPC9jvBHayj_f5Y_Q&s=10"]

let index = 0;

function showImages() {
    document.getElementById("img").src = images[index];
}
showImages();

function next() {
    index++;
    if (index == images.length) {
        index = 0;
    }
    showImages()
}

function prev() {
    index--;
    if (index < 0) {
        index = images.length - 1;
    }
    showImages()
}

setInterval(()=>{
    next()
},2000)