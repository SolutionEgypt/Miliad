// Slider functionality
let currentSlide = 0;
const slides = document.querySelectorAll('.slide');

function showSlide(n) {
    slides.forEach(slide => {
        slide.classList.remove('active');
    });
    
    currentSlide = (n + slides.length) % slides.length;
    slides[currentSlide].classList.add('active');
}

function changeSlide(n) {
    showSlide(currentSlide + n);
}
// فتح/قفل القائمة في الموبايل
function toggleMenu() {
    document.getElementById("mainMenu").classList.toggle("show");
}


// Auto slide change every 5 seconds
setInterval(() => {
    changeSlide(1);
}, 5000);

// Products data
const products = [

    {
        name: "مفك كهربائي محترف",
        image: "Images/d1.png",
        price: "450 جنيه",
        oldPrice: "550 جنيه", 
        description: "مفك كهربائي محترف بقوة 12 فولت مع مجموعة متنوعة من الرؤوس القابلة للتبديل.",
        specs: [
            "قوة 12 فولت",
            "يشمل 20 رأس مختلف",
            "بطارية ليثيوم قابلة لإعادة الشحن"
        ]
    },
    {
        name: "شنيور هيلتي 650 وات",
        image: "Images/d2.png",
        price: "1200 جنيه",
        oldPrice: "1400 جنيه",
        description: "مفك كهربائي محترف بقوة 12 فولت مع مجموعة متنوعة من الرؤوس القابلة للتبديل.",
        specs: [
            "قوة 12 فولت",
            "يشمل 20 رأس مختلف",
            "بطارية ليثيوم قابلة لإعادة الشحن"
        ]
    },
    {
        name: "ماكينة لحام 250 أمبير",
        image: "Images/d3.png",
        price: "3200 جنيه",
        oldPrice: "7200 جنيه", 
        description: "مفك كهربائي محترف بقوة 12 فولت مع مجموعة متنوعة من الرؤوس القابلة للتبديل.",
        specs: [
            "قوة 12 فولت",
            "يشمل 20 رأس مختلف",
            "بطارية ليثيوم قابلة لإعادة الشحن"
        ]
    },
    {
        name: "طقم أدوات كهربائية 32 قطعة",
        image: "Images/d4.png",
        price: "750 جنيه",
        oldPrice: "3200 جنيه",
         description: "مفك كهربائي محترف بقوة 12 فولت مع مجموعة متنوعة من الرؤوس القابلة للتبديل.",
        specs: [
            "قوة 12 فولت",
            "يشمل 20 رأس مختلف",
            "بطارية ليثيوم قابلة لإعادة الشحن"
        ]
    },
    {
        name: "منشار دائري 1200 وات",
        image: "Images/d5.png",
        price: "1800 جنيه",
        oldPrice: "5600",
         description: "مفك كهربائي محترف بقوة 12 فولت مع مجموعة متنوعة من الرؤوس القابلة للتبديل.",
        specs: [
            "قوة 12 فولت",
            "يشمل 20 رأس مختلف",
            "بطارية ليثيوم قابلة لإعادة الشحن"
        ]
    },
    {
        name: "مسدس سيليكون حراري",
        image: "Images/d6.png",
        price: "350 جنيه",
        oldPrice: "400 جنيه", 
        description: "مفك كهربائي محترف بقوة 12 فولت مع مجموعة متنوعة من الرؤوس القابلة للتبديل.",
        specs: [
            "قوة 12 فولت",
            "يشمل 20 رأس مختلف",
            "بطارية ليثيوم قابلة لإعادة الشحن"
        ]
    }
    ,


    {
        name: "مفك كهربائي محترف",
        image: "Images/mofek.png",
        price: "450 جنيه",
        oldPrice: "550 جنيه", 
        description: "مفك كهربائي محترف بقوة 12 فولت مع مجموعة متنوعة من الرؤوس القابلة للتبديل.",
        specs: [
            "قوة 12 فولت",
            "يشمل 20 رأس مختلف",
            "بطارية ليثيوم قابلة لإعادة الشحن"
        ]
    },
    {
        name: "شنيور هيلتي 650 وات",
        image: "Images/shanyor.jpg",
        price: "1200 جنيه",
        oldPrice: "1400 جنيه",
        description: "مفك كهربائي محترف بقوة 12 فولت مع مجموعة متنوعة من الرؤوس القابلة للتبديل.",
        specs: [
            "قوة 12 فولت",
            "يشمل 20 رأس مختلف",
            "بطارية ليثيوم قابلة لإعادة الشحن"
        ]
    },
    {
        name: "ماكينة لحام 250 أمبير",
        image: "Images/makenalaham.jpg",
        price: "3200 جنيه",
        oldPrice: "7200 جنيه", 
        description: "مفك كهربائي محترف بقوة 12 فولت مع مجموعة متنوعة من الرؤوس القابلة للتبديل.",
        specs: [
            "قوة 12 فولت",
            "يشمل 20 رأس مختلف",
            "بطارية ليثيوم قابلة لإعادة الشحن"
        ]
    },
    {
        name: "طقم أدوات كهربائية 32 قطعة",
        image: "Images/takam.png",
        price: "750 جنيه",
        oldPrice: "3200 جنيه",
         description: "مفك كهربائي محترف بقوة 12 فولت مع مجموعة متنوعة من الرؤوس القابلة للتبديل.",
        specs: [
            "قوة 12 فولت",
            "يشمل 20 رأس مختلف",
            "بطارية ليثيوم قابلة لإعادة الشحن"
        ]
    },
    {
        name: "منشار دائري 1200 وات",
        image: "Images/menshardaray.jpg",
        price: "1800 جنيه",
        oldPrice: "5600",
         description: "مفك كهربائي محترف بقوة 12 فولت مع مجموعة متنوعة من الرؤوس القابلة للتبديل.",
        specs: [
            "قوة 12 فولت",
            "يشمل 20 رأس مختلف",
            "بطارية ليثيوم قابلة لإعادة الشحن"
        ]
    },
    {
        name: "مسدس سيليكون حراري",
        image: "Images/mosadasdaaray.jpg",
        price: "350 جنيه",
        oldPrice: "400 جنيه", 
        description: "مفك كهربائي محترف بقوة 12 فولت مع مجموعة متنوعة من الرؤوس القابلة للتبديل.",
        specs: [
            "قوة 12 فولت",
            "يشمل 20 رأس مختلف",
            "بطارية ليثيوم قابلة لإعادة الشحن"
        ]
    },
    {
        name: "ماكينة غسيل ضغط عالي",
        image: "Images/makenaghaseal.png",
        price: "2500 جنيه",
        oldPrice: "3000 جنيه", 
        description: "مفك كهربائي محترف بقوة 12 فولت مع مجموعة متنوعة من الرؤوس القابلة للتبديل.",
        specs: [
            "قوة 12 فولت",
            "يشمل 20 رأس مختلف",
            "بطارية ليثيوم قابلة لإعادة الشحن"
        ]
    },
    {
        name: "كمبروسر هواء 50 لتر",
        image: "Images/kmoboroser.jpg",
        price: "4200 جنيه",
        oldPrice: "4500 جنيه",
         description: "مفك كهربائي محترف بقوة 12 فولت مع مجموعة متنوعة من الرؤوس القابلة للتبديل.",
        specs: [
            "قوة 12 فولت",
            "يشمل 20 رأس مختلف",
            "بطارية ليثيوم قابلة لإعادة الشحن"
        ]
    },
    {
        name: "منشار دائري 1200 وات",
        image: "Images/monshardaray85.jpg",
        price: "1800 جنيه",
        oldPrice: "3500",
         description: "مفك كهربائي محترف بقوة 12 فولت مع مجموعة متنوعة من الرؤوس القابلة للتبديل.",
        specs: [
            "قوة 12 فولت",
            "يشمل 20 رأس مختلف",
            "بطارية ليثيوم قابلة لإعادة الشحن"
        ]
    }
    
    // ,
    // {
    //     name: "مسدس سيليكون حراري",
    //     image: "Images/mosadasselkon.jpg",
    //     price: "350 جنيه",
    //     oldPrice: "400 جنيه", 
    //     description: "مفك كهربائي محترف بقوة 12 فولت مع مجموعة متنوعة من الرؤوس القابلة للتبديل.",
    //     specs: [
    //         "قوة 12 فولت",
    //         "يشمل 20 رأس مختلف",
    //         "بطارية ليثيوم قابلة لإعادة الشحن"
    //     ]
    // },
    // {
    //     name: "ماكينة غسيل ضغط عالي",
    //     image: "Images/makenaghaseal.png",
    //     price: "2500 جنيه",
    //     oldPrice: "3000 جنيه", 
    //     description: "مفك كهربائي محترف بقوة 12 فولت مع مجموعة متنوعة من الرؤوس القابلة للتبديل.",
    //     specs: [
    //         "قوة 12 فولت",
    //         "يشمل 20 رأس مختلف",
    //         "بطارية ليثيوم قابلة لإعادة الشحن"
    //     ]
    // },
    // {
    //     name: "كمبروسر هواء 50 لتر",
    //     image: "Images/kmoboroser.jpg",
    //     price: "4200 جنيه",
    //     oldPrice: "4500 جنيه",
    //      description: "مفك كهربائي محترف بقوة 12 فولت مع مجموعة متنوعة من الرؤوس القابلة للتبديل.",
    //     specs: [
    //         "قوة 12 فولت",
    //         "يشمل 20 رأس مختلف",
    //         "بطارية ليثيوم قابلة لإعادة الشحن"
    //     ]
    // }

];



// Cart functionality
let cartItemsCount = 0;
const cartCountElement = document.querySelector('.cart-count');

function addToCart(product) {
    let cartItems = JSON.parse(localStorage.getItem('cartItems')) || [];
    
    const existingItemIndex = cartItems.findIndex(item => 
        item.name === product.name && item.price === product.price
    );
    
    if (existingItemIndex >= 0) {
        cartItems[existingItemIndex].quantity = (cartItems[existingItemIndex].quantity || 1) + 1;
    } else {
        product.quantity = 1;
        cartItems.push(product);
    }
    
    localStorage.setItem('cartItems', JSON.stringify(cartItems));
    // updateCartCount();
    loadCartCount();
}


// Event listeners
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('add-to-cart-btn')) {
        const productCard = e.target.closest('.product-card');
        const productName = productCard.querySelector('h3').textContent;
        const product = products.find(p => p.name === productName);
        
        if (product) {
            addToCart(product);
        } else {
            console.error('المنتج غير موجود في القائمة');
        }
    }
});



// Cart link
document.querySelector('.cart-link').addEventListener('click', function(e) {
    e.preventDefault();
    window.location.href = 'cart.html';
});





function loadCartCount() {
    try {
        const cartItems = JSON.parse(localStorage.getItem('cartItems')) || [];
        const itemsCount = cartItems.length;
        const cartCountElement = document.querySelector('.cart-count');
        if (cartCountElement) {
            cartCountElement.textContent = itemsCount;
        } else {
            console.error("Element with class 'cart-count' not found");
        }
    
    } catch (e) {
        console.error("Error parsing cart items:", e);
        alert("حدث خطأ أثناء تحميل السلة");
    }
}



window.addEventListener('DOMContentLoaded', loadCartCount);

const bestsellerGrid = document.getElementById("bestseller");
const discountGrid = document.getElementById("discount");


const bestsellerGridForMoreThan = document.getElementById("bestsellerForMoreThan");
const discountGridForMoreThan = document.getElementById("discountForMoreThan");




 



    function renderProducts(containerId, list) {
  const container = document.getElementById(containerId);
  container.innerHTML = "";
  list.forEach((p, index) => {
    container.innerHTML += `
      <div class="product-card">
        <a href="product-details.html?id=${index}">
          <img src="${p.image}" alt="${p.name}">
        </a>
        <div class="product-info">
          <h3>${p.name}</h3>
          <div class="price">
            ${p.oldPrice ? `<span class="old-price">${p.oldPrice}</span>` : ""}
            ${p.price}
          </div>
          <div class="product-actions">
            <button class="add-to-cart-btn">أضف إلى السلة</button>
            <a href="product-details.html?id=${index}" class="view-details-btn">عرض التفاصيل</a>
          </div>
        </div>
      </div>
    `;
  });
}

renderProducts("bestseller", products.slice(0, 6));  
renderProducts("bestsellerForMoreThan", products.slice(6));






    function getRandom(arr, count) {
  return count ? [...arr].sort(() => 0.5 - Math.random()).slice(0, count) : arr;
}


    // تحميل المنتجات
    renderProducts("bestseller", getRandom(products));
    renderProducts("bestsellerForMoreThan", getRandom(products));



    

    // تفعيل Swiper














    

document.querySelectorAll(".faq-question").forEach(btn => {
  btn.addEventListener("click", () => {
    const faq = btn.parentElement;
    faq.classList.toggle("active");
  });
});



   document.addEventListener('DOMContentLoaded', function() {
            let currentSlide = 0;
            const slides = document.querySelectorAll('.slide');
            
            function showSlide(n) {
                slides.forEach(slide => slide.classList.remove('active'));
                currentSlide = (n + slides.length) % slides.length;
                slides[currentSlide].classList.add('active');
            }
            
            setInterval(() => {
                showSlide(currentSlide + 1);
            }, 3000);
            
            // سكريبت للقائمة الهامبرجر
            const hamburgerMenu = document.querySelector('.hamburger-menu');
            const mainMenu = document.querySelector('.main-menu');
            const overlay = document.querySelector('.overlay');
            const menuIcon = hamburgerMenu.querySelector('i');
            
            hamburgerMenu.addEventListener('click', function() {
                mainMenu.classList.toggle('active');
                overlay.classList.toggle('active');
                
                // تغيير الأيقونة
                if (mainMenu.classList.contains('active')) {
                    menuIcon.classList.remove('fa-bars');
                    menuIcon.classList.add('fa-times');
                } else {
                    menuIcon.classList.remove('fa-times');
                    menuIcon.classList.add('fa-bars');
                }
            });
            
            // إغلاق القائمة عند النقر على الغطاء
            overlay.addEventListener('click', function() {
                mainMenu.classList.remove('active');
                overlay.classList.remove('active');
                menuIcon.classList.remove('fa-times');
                menuIcon.classList.add('fa-bars');
            });
        });