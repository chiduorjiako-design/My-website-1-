document.addEventListener("DOMContentLoaded", function () {

    // LOAD JSON
    fetch("images.json")
        .then(response => response.json())
        .then(data => {

            const images = data.images;

            
            const gallery = document.getElementById("gallery");

            if (gallery) {
                images.forEach(item => {  

                   const img = document.createElement("img");
                   img.src = item.src;
                   img.alt = item.desc;

            
    

                    img.addEventListener("click", function () {
                        const overlay = document.createElement("div");
                        overlay.style.position = "fixed";
                        overlay.style.top = "0";
                        overlay.style.left = "0";
                        overlay.style.width = "100%";
                        overlay.style.height = "100%";
                        overlay.style.background = "rgba(0,0,0,0.8)";
                        overlay.style.display = "flex";
                        overlay.style.alignItems = "center";
                        overlay.style.justifyContent = "center";

                        const bigImg = document.createElement("img");
                        bigImg.src = item.src;
                        bigImg.style.maxWidth = "90%";
                        bigImg.style.maxHeight = "90%";
                        bigImg.style.borderRadius = "10px";

                        overlay.appendChild(bigImg);

                        overlay.addEventListener("click", function () {
                            document.body.removeChild(overlay);
                        });

                        document.body.appendChild(overlay);
                    });

                    gallery.appendChild(img);
                });
            }


            const carouselImg= document.getElementById("carousel-image");
            const nextBtn= document.querySelector(".next");
            const previousBtn= document.querySelector(".previous");
            const dotsContainer= document.getElementById ("dots");


            if (carouselImg && nextBtn && previousBtn) {

                let currentIndex = 0;

                function showImage() {
                    carouselImg.src = images[currentIndex].src;
                }
                // to move to the next image
                function nextImage() {
                    currentIndex = (currentIndex + 1) % images.length; 
                    showImage();
                }
               //to move to prev image
                function previousImage() {
                    currentIndex = (currentIndex - 1 + images.length) % images.length;
                    showImage();
                }

            

                //Creating Dots
                function createDots() {
                    if (!dotsContainer) return;
                    dotsContainer.innerHTML="";

                    images.forEach ((_, index)=> {
                        const dot= document.createElement("span");

                        // to jump a selected image when a dot is clicked
                        dot.addEventListener("click", ()=> {
                            currentIndex= index;
                            showImage();

                        });

                        dotsContainer.appendChild(dot);
                    })

                }

                // highlighting active dots
                function updateDots() {
                    if (!dotsContainer) return;
                    const dots= dotsContainer.querySelectorAll("span");
                    dot.forEach((dots, index)=> {
                        dot.classList.toggle("active", index=== currentIndex);
                    });

                } 

                showImage()
                createDots()

                nextBtn.addEventListener("click", nextImage);
                previousBtn.addEventListener("click", previousImage);

                let interval = setInterval(nextImage, 3000);

                carouselImg.addEventListener("mouseenter", () => {
                    clearInterval(interval);
                });

                carouselImg.addEventListener("mouseleave", () => {
                    interval = setInterval(nextImage, 3000);
                });
            }

        })
        .catch(error => console.error("JSON error:", error));

    const form = document.querySelector("form");

    if (form) {
        form.addEventListener("submit", function (e) {
            e.preventDefault();
            alert("Message Sent");
            form.reset();
        });
    }

});