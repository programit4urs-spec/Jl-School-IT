// EMAILJS INIT
(function(){
  emailjs.init("n2HvigrcnziFHg5w9");
})();

document.getElementById("contact-form").addEventListener("submit", function(e){
  e.preventDefault();
  emailjs.sendForm("service_ppgmu8m","template_0p63rbq", this)
  .then(()=> alert("Transmission successful."))
  .catch(()=> alert("Transmission failed."));
  this.reset();
});

// LOGIN
function openLogin(){
  document.getElementById("loginModal").style.display="flex";
}
function closeLogin(){
  document.getElementById("loginModal").style.display="none";
}

// MATRIX RAIN
const canvas=document.getElementById("matrix");
const ctx=canvas.getContext("2d");

canvas.height=window.innerHeight;
canvas.width=window.innerWidth;

const letters="01";
const fontSize=14;
const columns=canvas.width/fontSize;
const drops=[];

for(let x=0;x<columns;x++)
  drops[x]=1;

function draw(){
  ctx.fillStyle="rgba(0,0,0,0.05)";
  ctx.fillRect(0,0,canvas.width,canvas.height);
  ctx.fillStyle="#00ff88";
  ctx.font=fontSize+"px monospace";

  for(let i=0;i<drops.length;i++){
    const text=letters[Math.floor(Math.random()*letters.length)];
    ctx.fillText(text,i*fontSize,drops[i]*fontSize);

    if(drops[i]*fontSize>canvas.height && Math.random()>0.975)
      drops[i]=0;

    drops[i]++;
  }
}
setInterval(draw,33);

// TYPING EFFECT (300 words)
const text = `Welcome to JL School IT — the elite underground technology program built for those who refuse ordinary education. This course is engineered for individuals who want complete control over digital systems. Inside this structured training environment, you will master programming fundamentals, modern web architecture, server-side logic, structured databases, authentication systems, and cybersecurity awareness. You will understand how networks communicate, how encryption protects data, how real infrastructure operates, and how professional developers construct scalable systems. This is not theory without action. Every module requires execution. You will build real responsive interfaces, deploy functional backend systems, structure databases properly, and apply secure coding practices used in professional environments. We introduce command-line workflows, hosting fundamentals, server environments, HTTP protocols, and system logic breakdown. By the end of this training, you will not just write code — you will understand systems. You will think structurally, design intelligently, and build securely. Access to the complete program is available for 90 dollars. No hidden cost. No distractions. Only skill acquisition and structured digital mastery. If you are prepared to move beyond average knowledge and step into controlled technological capability, initiate secure contact and begin your transformation.`;

let i=0;
function type(){
  if(i<text.length){
    document.getElementById("typedText").innerHTML += text.charAt(i);
    i++;
    setTimeout(type,15);
  }
}
type();