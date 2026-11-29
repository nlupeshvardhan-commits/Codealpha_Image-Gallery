const photos = [
  {title:"Quiet Mountains",category:"nature",url:"https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1100"},
  {title:"Coastal Escape",category:"travel",url:"https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1100"},
  {title:"City Geometry",category:"city",url:"https://images.unsplash.com/photo-1511818966892-d7d671e672a2?w=1100"},
  {title:"Forest Path",category:"nature",url:"https://images.unsplash.com/photo-1448375240586-882707db888b?w=1100"},
  {title:"Old Streets",category:"travel",url:"https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=1100"},
  {title:"Modern Lines",category:"city",url:"https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=1100"},
  {title:"Open Sea",category:"nature",url:"https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=1100"},
  {title:"Mountain Road",category:"travel",url:"https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=1100"},
  {title:"Urban Detail",category:"city",url:"https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=1100"}
];
const gallery=document.getElementById("gallery");
const lightbox=document.getElementById("lightbox");
const viewerImg=document.getElementById("lightboxImg");
const caption=document.getElementById("caption");
const counter=document.getElementById("counter");
let visiblePhotos=[...photos],current=0;

function render(list){
  visiblePhotos=list;
  gallery.innerHTML="";
  list.forEach((photo,index)=>{
    const card=document.createElement("button");
    card.className="photo";card.type="button";
    card.setAttribute("aria-label",`View ${photo.title}`);
    card.innerHTML=`<img src="${photo.url}" alt="${photo.title}" loading="lazy"><span>${photo.title}</span>`;
    card.addEventListener("click",()=>openViewer(index));
    gallery.appendChild(card);
  });
}
function openViewer(index){current=index;updateViewer();lightbox.classList.add("open");lightbox.setAttribute("aria-hidden","false");document.body.style.overflow="hidden";}
function updateViewer(){const p=visiblePhotos[current];viewerImg.src=p.url;viewerImg.alt=p.title;caption.textContent=p.title;counter.textContent=`${current+1} / ${visiblePhotos.length}`;}
function move(step){current=(current+step+visiblePhotos.length)%visiblePhotos.length;updateViewer();}
function closeViewer(){lightbox.classList.remove("open");lightbox.setAttribute("aria-hidden","true");document.body.style.overflow="";}
document.querySelectorAll(".filter").forEach(button=>button.addEventListener("click",()=>{
  document.querySelector(".filter.active").classList.remove("active");button.classList.add("active");
  const type=button.dataset.filter;render(type==="all"?photos:photos.filter(p=>p.category===type));
}));
document.getElementById("closeBtn").addEventListener("click",closeViewer);
document.getElementById("prevBtn").addEventListener("click",()=>move(-1));
document.getElementById("nextBtn").addEventListener("click",()=>move(1));
lightbox.addEventListener("click",e=>{if(e.target===lightbox)closeViewer();});
document.addEventListener("keydown",e=>{if(!lightbox.classList.contains("open"))return;if(e.key==="Escape")closeViewer();if(e.key==="ArrowRight")move(1);if(e.key==="ArrowLeft")move(-1);});
render(photos);
