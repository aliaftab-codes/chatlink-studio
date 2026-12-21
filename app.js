const phoneInput=document.getElementById('phone');
const messageInput=document.getElementById('message');
const generateButton=document.getElementById('generate');
const errorBox=document.getElementById('error');
const result=document.getElementById('result');
const empty=document.getElementById('empty');
const linkText=document.getElementById('linkText');
const qr=document.getElementById('qrcode');
let currentUrl='';
document.getElementById('year').textContent=new Date().getFullYear();
messageInput.addEventListener('input',()=>{document.getElementById('count').textContent=messageInput.value.length+' / 1000';document.getElementById('preview').textContent=messageInput.value||'Your message will appear here…';});
function buildLink(){const digits=phoneInput.value.replace(/\D/g,'');if(digits.length<8||digits.length>15){errorBox.textContent='Please enter a valid number with country code (8–15 digits).';return;}const message=messageInput.value.trim();currentUrl='https://wa.me/'+digits+(message?'?text='+encodeURIComponent(message):'');errorBox.textContent='';linkText.textContent=currentUrl;document.getElementById('open').href=currentUrl;empty.hidden=true;result.hidden=false;document.getElementById('status').textContent='Link ready';qr.innerHTML='';if(typeof QRCode==='undefined'){qr.textContent='QR library could not load. Please refresh and try again.';return;}new QRCode(qr,{text:currentUrl,width:140,height:140,colorDark:'#101828',colorLight:'#ffffff',correctLevel:QRCode.CorrectLevel.M});document.getElementById('success').textContent='';}
generateButton.addEventListener('click',buildLink);
phoneInput.addEventListener('keydown',e=>{if(e.key==='Enter')buildLink();});
document.getElementById('copy').addEventListener('click',async()=>{if(!currentUrl)return;try{await navigator.clipboard.writeText(currentUrl);document.getElementById('copy').textContent='Copied!';document.getElementById('success').textContent='Link copied to clipboard.';setTimeout(()=>document.getElementById('copy').textContent='Copy',1600);}catch{document.getElementById('success').textContent='Copy is unavailable in this browser. Select and copy the link above.';}});
document.getElementById('download').addEventListener('click',()=>{const image=qr.querySelector('canvas')||qr.querySelector('img');if(!image)return;const url=image.tagName==='CANVAS'?image.toDataURL('image/png'):image.src;const a=document.createElement('a');a.href=url;a.download='chatlink-studio-qr.png';a.click();});
