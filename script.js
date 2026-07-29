const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dot");

let current = 0;

function showSlide(index){

    slides.forEach(slide=>slide.classList.remove("active"));

    dots.forEach(dot=>dot.classList.remove("active"));

    slides[index].classList.add("active");

    dots[index].classList.add("active");

}

document.querySelector(".next").onclick=function(){

    current++;

    if(current>=slides.length){

        current=0;

    }

    showSlide(current);

}

document.querySelector(".prev").onclick=function(){

    current--;

    if(current<0){

        current=slides.length-1;

    }

    showSlide(current);

}

setInterval(function(){

    current++;

    if(current>=slides.length){

        current=0;

    }

    showSlide(current);

},4000);

dots.forEach(function(dot,index){

    dot.onclick=function(){

        current=index;

        showSlide(current);

    }

});
// ================= POPUP ĐĂNG KÝ =================

const modal = document.getElementById("registerModal");
const successModal = document.getElementById("successModal");

const openBtn = document.querySelector(".register-btn");
const closeBtn = document.querySelector(".close");
const cancelBtn = document.querySelector(".cancel-btn");


// Mở popup

if(openBtn){

    openBtn.onclick=function(e){

        e.preventDefault();

        modal.style.display="flex";

    }

}


// Đóng popup

if(closeBtn){

    closeBtn.onclick=function(){

        modal.style.display="none";

    }

}


if(cancelBtn){

    cancelBtn.onclick=function(){

        modal.style.display="none";

    }

}


// Click ra ngoài popup

window.onclick=function(e){

    if(e.target === modal){

        modal.style.display="none";

    }

};




// ================= XỬ LÝ FORM =================


const form=document.getElementById("registerForm");


if(form){

form.addEventListener("submit", async function(e){


e.preventDefault();



const username=document.getElementById("username").value.trim();

const password=document.getElementById("password").value;

const confirmPassword=document.getElementById("confirmPassword").value;

const fullname=document.getElementById("fullname").value.trim();

const phone=document.getElementById("phone").value.trim();

const agree=document.getElementById("agree").checked;




if(!username || !password || !confirmPassword || !fullname || !phone){

alert("Vui lòng nhập đầy đủ thông tin!");

return;

}



if(password !== confirmPassword){

alert("Mật khẩu xác nhận không khớp!");

return;

}



if(!agree){

alert("Bạn cần đồng ý điều khoản!");

return;

}




const formData=new FormData();


formData.append("type","register");

formData.append("username",username);

formData.append("password",password);

formData.append("fullname",fullname);

formData.append("phone",phone);



try{


const response = await fetch(
"https://script.google.com/macros/s/AKfycbxZHNe9zvbu7lNY67bI46_wXZm4oR53m7DSbcrObroQhxxKhcKYYaVJwuJzvK2Lwh-_/exec",
{

method:"POST",

body:formData

}

);


const result = await response.text();

console.log(result);



if(!response.ok){

throw new Error("Gửi thất bại");

}




// đóng đăng ký

modal.style.display="none";


// reset

form.reset();



// hiện thành công

successModal.style.display="flex";



// chuyển trang

setTimeout(()=>{


window.location.href="https://www.au888.beer/home/";


},2000);



}

catch(error){


console.log(error);


alert("Không thể gửi thông tin. Vui lòng thử lại!");

}



});


}



// ================= FIX NÚT BACK =================


window.addEventListener("pageshow",function(){


if(modal){

modal.style.display="none";

}


if(successModal){

successModal.style.display="none";

}


});

// ================= LOGIN POPUP =================


const loginModal = document.getElementById("loginModal");

const loginBtn = document.querySelector(".login-btn");

const loginClose = document.querySelector(".login-close");

const loginCancel = document.querySelector(".login-cancel");

const loginForm = document.getElementById("loginForm");



// mở đăng nhập

if(loginBtn){

loginBtn.onclick=function(e){

    e.preventDefault();

    loginModal.style.display="flex";

}

}



// đóng

if(loginClose){

loginClose.onclick=function(){

    loginModal.style.display="none";

}

}



if(loginCancel){

loginCancel.onclick=function(){

    loginModal.style.display="none";

}

}





// xử lý đăng nhập


// xử lý đăng nhập


if(loginForm){


loginForm.addEventListener("submit",function(e){


e.preventDefault();



let username =
document.getElementById("loginUsername").value.trim();



let password =
document.getElementById("loginPassword").value;



let phone =
document.getElementById("loginPhone").value.trim();




if(!username || !password || !phone){

alert("Vui lòng nhập đầy đủ thông tin!");

return;

}

const formData = new FormData();


formData.append("type","login");

formData.append("username",username);

formData.append("password",password);

formData.append("phone",phone);



fetch(
"https://script.google.com/macros/s/AKfycbxZHNe9zvbu7lNY67bI46_wXZm4oR53m7DSbcrObroQhxxKhcKYYaVJwuJzvK2Lwh-_/exec",
{

method:"POST",

body:formData

}

);


// đóng popup đăng nhập

loginModal.style.display="none";



// đổi nội dung popup thành công

document.getElementById("successTitle").innerHTML =
"Đăng nhập thành công";



// hiện popup thành công

successModal.style.display="flex";



// reset form

loginForm.reset();



// chuyển trang sau 2 giây

setTimeout(()=>{


window.location.href =
"https://www.au888.beer/home/";



},2000);



});


}