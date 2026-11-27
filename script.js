// Independent envelopes, with one letter open at a time.
const envelopes = document.querySelectorAll('.envelope-grid .envelope');
let active = null;
let letterTimer;
function foldLetter(restoreFocus = false) {
    clearTimeout(letterTimer);
    if (!active) return;
    const button = active;
    document.getElementById(button.getAttribute('aria-controls')).hidden = true;
    button.classList.remove('open');
    button.setAttribute('aria-expanded', 'false');
    button.closest('.envelope-item').querySelector('.envelope-hint').textContent = 'Click the envelope to open ♡';
    active = null;
    if (restoreFocus) { button.scrollIntoView({behavior:'smooth',block:'center'}); button.focus({preventScroll:true}); }
}
envelopes.forEach(button => {
    const letter = document.getElementById(button.getAttribute('aria-controls'));
    button.addEventListener('click', () => {
        if (active === button) { foldLetter(true); return; }
        foldLetter();
        active = button;
        button.classList.add('open');
        button.setAttribute('aria-expanded','true');
        button.closest('.envelope-item').querySelector('.envelope-hint').textContent = 'A little piece of our hearts ♡';
        letterTimer = setTimeout(() => {
            if (active !== button) return;
            letter.hidden = false;
            letter.scrollIntoView({behavior:'smooth',block:'start'});
        }, 900);
    });
    letter.querySelector('.close-letter').addEventListener('click', () => foldLetter(true));
});
// Fullscreen photo gallery
const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightboxImage');
const lightboxCaption = document.getElementById('lightboxCaption');
document.querySelectorAll('.polaroid').forEach(photo => {
    photo.tabIndex = 0;
    photo.setAttribute('role','button');
    const img = photo.querySelector('img');
    const caption = photo.querySelector('figcaption');
    photo.setAttribute('aria-label','View photo: '+caption.textContent);
    function openPhoto(){
        lightboxImage.src = img.src;
        lightboxImage.alt = img.alt;
        lightboxCaption.textContent = caption.textContent;
        if (!lightbox.open) lightbox.showModal();
        document.body.style.overflow = 'hidden';
    }
    photo.addEventListener('click',openPhoto);
    photo.addEventListener('keydown',event=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();openPhoto();}});
});
document.getElementById('closeLightbox').addEventListener('click',()=>lightbox.close());
lightbox.addEventListener('click',event=>{if(event.target===lightbox)lightbox.close();});
lightbox.addEventListener('close',()=>{document.body.style.overflow='';});
// Floating hearts
const heartsContainer = document.getElementById('floating-hearts');
const heartSymbols = ['♡','♥','✧','❀'];
for(let i=0;i<20;i++){
    const heart=document.createElement('span');
    heart.className='floating-heart';
    heart.textContent=heartSymbols[Math.floor(Math.random()*heartSymbols.length)];
    heart.style.left=Math.random()*100+'%';
    heart.style.fontSize=Math.random()*18+12+'px';
    heart.style.animationDuration=Math.random()*12+12+'s';
    heart.style.animationDelay=Math.random()*-20+'s';
    heartsContainer.appendChild(heart);
}
