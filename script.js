// ===============================
// CART
// ===============================

let cart = 0;

const cartCount = document.getElementById("cart-count");

const buttons = document.querySelectorAll(".add-cart");

buttons.forEach((button)=>{

    button.addEventListener("click",()=>{

        cart++;

        cartCount.innerText = cart;

        button.innerText="Added ✓";

        button.style.background="#16a34a";

        setTimeout(()=>{

            button.innerText="Add To Cart";

            button.style.background="#4f46e5";

        },1000);

    });

});



// ===============================
// NAVBAR SHADOW
// ===============================

const header = document.querySelector("header");

window.addEventListener("scroll",()=>{

    if(window.scrollY>60){

        header.style.boxShadow="0 10px 30px rgba(0,0,0,.12)";

    }

    else{

        header.style.boxShadow="0 3px 15px rgba(0,0,0,.08)";

    }

});




// ===============================
// SCROLL TO TOP
// ===============================

const topBtn=document.createElement("button");

topBtn.innerHTML="↑";

document.body.appendChild(topBtn);

topBtn.classList.add("top-btn");

topBtn.style.position="fixed";
topBtn.style.bottom="30px";
topBtn.style.right="30px";

topBtn.style.width="55px";
topBtn.style.height="55px";

topBtn.style.borderRadius="50%";

topBtn.style.border="none";

topBtn.style.background="#4f46e5";

topBtn.style.color="#fff";

topBtn.style.fontSize="24px";

topBtn.style.cursor="pointer";

topBtn.style.display="none";

topBtn.style.zIndex="999";

window.addEventListener("scroll",()=>{

    if(window.scrollY>400){

        topBtn.style.display="block";

    }

    else{

        topBtn.style.display="none";

    }

});


topBtn.addEventListener("click",()=>{

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});




// ===============================
// CARD HOVER
// ===============================

const cards=document.querySelectorAll(".card");

cards.forEach(card=>{

    card.addEventListener("mouseenter",()=>{

        card.style.transform="translateY(-12px)";

    });

    card.addEventListener("mouseleave",()=>{

        card.style.transform="translateY(0px)";

    });

});




// ===============================
// NEWSLETTER
// ===============================

const form=document.querySelector("form");

form.addEventListener("submit",(e)=>{

    e.preventDefault();

    const input=form.querySelector("input");

    if(input.value===""){

        alert("Please enter your email.");

        return;

    }

    alert("Thank you for subscribing 🎉");

    input.value="";

});




// ===============================
// BUTTON RIPPLE
// ===============================

const btns=document.querySelectorAll("button");

btns.forEach(btn=>{

btn.addEventListener("click",(e)=>{

const circle=document.createElement("span");

const x=e.offsetX;

const y=e.offsetY;

circle.style.left=x+"px";

circle.style.top=y+"px";

circle.classList.add("ripple");

btn.appendChild(circle);

setTimeout(()=>{

circle.remove();

},600);

});

});




// ===============================
// SCROLL ANIMATION
// ===============================

const observer=new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("show");

}

});

});

document.querySelectorAll(".card,.feature").forEach(el=>{

observer.observe(el);

});