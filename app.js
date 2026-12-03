const plants = [
 {id:"kumis-kucing",name:"Kumis Kucing",latin:"Orthosiphon aristatus",category:"TANAMAN HERBAL",image:"assets/kumis-kucing.jpg",short:"Tanaman herbal dengan bunga dan benang sari panjang menyerupai kumis kucing.",info:"Kumis kucing merupakan tanaman dari keluarga Lamiaceae. Daunnya berwarna hijau, berbentuk lonjong dengan tepi bergerigi. Bunganya memiliki benang sari panjang yang menyerupai kumis kucing.",benefits:["Secara tradisional dimanfaatkan sebagai tanaman herbal untuk membantu melancarkan buang air kecil.","Mengandung senyawa alami, termasuk flavonoid.","Dimanfaatkan dalam ramuan tradisional dan penelitian tanaman obat."],ornamental:"Kumis kucing juga dapat menjadi tanaman hias karena bunganya unik dan menarik. Tanaman ini dapat ditanam di halaman, taman sekolah, atau pot.",care:["Sediakan sinar matahari yang cukup.","Siram secara teratur tanpa membuat media tanam tergenang.","Gunakan tanah yang subur dan memiliki drainase baik.","Pangkas bagian yang kering."],note:"Catatan: Informasi penggunaan tradisional bukan pengganti saran tenaga kesehatan. Jangan mengonsumsi tanaman herbal tanpa memastikan keamanan dan kesesuaiannya."},
 {id:"kastuba-merah",name:"Kastuba Merah",latin:"Euphorbia pulcherrima",category:"TANAMAN HIAS",image:"assets/kastuba-merah.jpg",short:"Tanaman hias dengan daun pelindung berwarna merah cerah.",info:"Kastuba merah dikenal karena daun pelindung (braktea) di bagian atas yang berwarna merah cerah. Bunga aslinya berukuran kecil dan terletak di bagian tengah tanaman.",benefits:["Memperindah halaman, taman, dan lingkungan sekolah.","Digunakan sebagai tanaman dekorasi.","Menambah variasi warna dan nilai estetika lingkungan.","Memiliki nilai ekonomi sebagai tanaman hias."],ornamental:"Kastuba merah cocok dijadikan tanaman hias dalam pot karena warna merahnya mencolok dan menarik.",care:["Letakkan di tempat dengan cahaya terang yang sesuai.","Siram secukupnya dan hindari media terlalu basah.","Gunakan media tanam dengan drainase baik.","Hindari kontak dengan getah; getahnya dapat mengiritasi kulit dan mata."],note:"Catatan: Getah kastuba dapat menyebabkan iritasi pada kulit dan mata. Jauhkan dari jangkauan anak kecil dan hewan peliharaan."},
 {id:"lidah-buaya",name:"Lidah Buaya",latin:"Aloe vera",category:"SUKULEN",image:"assets/lidah-buaya.jpg",short:"Tanaman sukulen dengan daun tebal yang menyimpan gel bening.",info:"Lidah buaya merupakan tanaman sukulen. Daunnya tebal, berdaging, berwarna hijau, dan memiliki gerigi kecil di tepinya. Bagian dalam daun mengandung gel bening.",benefits:["Gel lidah buaya digunakan dalam sejumlah produk pelembap kulit.","Dimanfaatkan sebagai bahan produk perawatan diri.","Menjadi tanaman koleksi yang relatif mudah dirawat.","Membantu memperindah lingkungan rumah dan sekolah."],ornamental:"Bentuk daunnya yang tebal dan tersusun seperti roset membuat lidah buaya menarik ditanam di pot sebagai tanaman hias.",care:["Tempatkan di lokasi terang dengan sinar matahari yang cukup.","Siram ketika media tanam mulai mengering.","Gunakan media tanam porous dan pot berlubang.","Hindari penyiraman berlebihan."],note:"Catatan: Gel untuk pemakaian luar berbeda dengan bagian lateks/ getah kuning. Jangan mengonsumsi lidah buaya tanpa panduan yang tepat."},
 {id:"krisan",name:"Bunga Krisan",latin:"Chrysanthemum × morifolium",category:"TANAMAN BERBUNGA",image:"assets/krisan.jpg",short:"Tanaman berbunga dengan warna dan bentuk bunga yang beragam.",info:"Bunga krisan atau seruni merupakan tanaman hias berbunga. Bunganya memiliki banyak variasi warna, sedangkan daunnya hijau, berlekuk, dan bergerigi.",benefits:["Memperindah taman dan lingkungan rumah.","Digunakan sebagai bunga dekorasi dan bunga potong.","Memiliki nilai ekonomi dalam usaha florikultura.","Beberapa kultivar tertentu dimanfaatkan sebagai bahan teh; tidak semua jenis ditujukan untuk konsumsi."],ornamental:"Krisan sangat cocok dijadikan tanaman hias karena bunganya indah, berwarna menarik, dan memiliki banyak bentuk.",care:["Letakkan di tempat yang mendapat cahaya matahari cukup.","Jaga kelembapan media tanam tanpa membuatnya becek.","Buang bunga yang sudah layu.","Pastikan sirkulasi udara baik."],note:"Catatan: Pemanfaatan sebagai teh hanya untuk jenis yang memang sesuai dan aman untuk pangan."},
 {id:"lili-paris",name:"Lili Paris",latin:"Chlorophytum comosum",category:"TANAMAN HIAS DAUN",image:"assets/lili-paris.jpg",short:"Tanaman berdaun panjang melengkung dengan garis hijau dan putih.",info:"Lili Paris memiliki daun panjang, ramping, dan melengkung. Daunnya umumnya berwarna hijau dengan garis putih. Tanaman tumbuh berumpun dan dapat menghasilkan anakan pada tangkai yang menjuntai.",benefits:["Memperindah ruangan dan taman.","Cocok sebagai tanaman hias indoor maupun outdoor yang teduh.","Mudah diperbanyak melalui anakan.","Menambah kesan asri pada lingkungan."],ornamental:"Perpaduan warna hijau dan putih serta bentuk daun yang menjuntai membuat Lili Paris cocok ditanam di pot, pot gantung, atau taman.",care:["Letakkan di tempat terang dengan cahaya tidak langsung atau teduh terang.","Siram saat permukaan media mulai mengering.","Gunakan media tanam yang gembur dan memiliki drainase baik.","Pisahkan anakan jika ingin memperbanyak tanaman."],note:"Catatan: Kebutuhan cahaya dan air dapat berbeda menurut kondisi lingkungan."},
 {id:"pangkas-kuning",name:"Pangkas Kuning",latin:"Nama ilmiah perlu dikonfirmasi",category:"TANAMAN HIAS — IDENTIFIKASI",image:"assets/pangkas-kuning.jpg",short:"Nama lokal yang digunakan pada label kelompok; identitas botani masih perlu dipastikan.",info:"Tanaman ini dicantumkan menggunakan nama lokal “Pangkas Kuning”. Berdasarkan foto yang tersedia, identitas spesies dan nama ilmiahnya belum dapat dipastikan. Karena nama lokal dapat berbeda antarwilayah, diperlukan foto daun, batang, dan bentuk tanaman secara keseluruhan untuk identifikasi yang lebih akurat.",benefits:["Dapat dicantumkan sebagai tanaman penghias setelah jenisnya dipastikan.","Berpotensi menambah variasi dan keindahan area taman.","Manfaat khusus selain fungsi hias belum dapat dipastikan sebelum identifikasi."],ornamental:"Untuk sementara, tanaman dicatat sebagai tanaman yang digunakan kelompok dalam penghijauan. Keterangan jenis dan karakter hias perlu diperbarui setelah identifikasi dikonfirmasi.",care:["Ikuti kondisi perawatan tanaman saat ini dan amati respons daunnya.","Hindari penyiraman berlebihan.","Pastikan media tanam tidak tergenang.","Konfirmasikan jenis tanaman sebelum mencantumkan manfaat khusus."],note:"Penting: Nama ilmiah, manfaat khusus, dan kebutuhan perawatan belum dicantumkan sebagai fakta karena spesiesnya belum teridentifikasi."}
];

const grid = document.getElementById("plantGrid");
const modal = document.getElementById("modal");
let currentPlant = null;

function renderCards(){
 grid.innerHTML = plants.map((p,i)=>`<article class="plant-card" style="animation-delay:${i*80}ms">
  <div class="card-image"><img src="${p.image}" alt="${p.name}" loading="lazy"><span class="card-number">0${i+1} / 06</span></div>
  <div class="card-body"><h3>${p.name}</h3><p class="latin">${p.latin}</p><p class="card-desc">${p.short}</p>
  <div class="card-bottom"><span class="card-type">${p.category}</span><button class="open-detail" data-id="${p.id}">Lihat detail ↗</button></div></div></article>`).join("");
 grid.querySelectorAll("button").forEach(b=>b.addEventListener("click",()=>openPlant(b.dataset.id)));
}
function plantUrl(p){const u=new URL(window.location.href);u.search="";u.hash="";u.searchParams.set("plant",p.id);return u.toString()}
function openPlant(id,updateUrl=true){
 const p=plants.find(x=>x.id===id); if(!p)return;
 currentPlant=p;
 document.getElementById("detailImage").src=p.image;
 document.getElementById("detailImage").alt=p.name;
 document.getElementById("detailCategory").textContent=p.category;
 document.getElementById("detailName").textContent=p.name;
 document.getElementById("detailLatin").textContent=p.latin;
 document.getElementById("detailInfo").textContent=p.info;
 document.getElementById("detailBenefits").innerHTML=p.benefits.map(x=>`<li>${x}</li>`).join("");
 document.getElementById("detailOrnamental").textContent=p.ornamental;
 document.getElementById("detailCare").innerHTML=p.care.map(x=>`<li>${x}</li>`).join("");
 document.getElementById("detailNote").textContent=p.note;
 const qr=document.getElementById("detailQr");qr.innerHTML="";
 const url=plantUrl(p);
 if(window.QRCode){new QRCode(qr,{text:url,width:134,height:134,colorDark:"#123b2b",colorLight:"#ffffff",correctLevel:QRCode.CorrectLevel.H});document.getElementById("qrHint").textContent=""}
 else{document.getElementById("qrHint").textContent="QR Code memerlukan koneksi internet saat pertama kali dibuat."}
 document.getElementById("downloadQr").onclick=()=>downloadQr(p);
 modal.classList.add("show");modal.setAttribute("aria-hidden","false");document.body.style.overflow="hidden";
 if(updateUrl){history.pushState({plant:id},"",url)}
}
function closeModal(updateUrl=true){
 modal.classList.remove("show");modal.setAttribute("aria-hidden","true");document.body.style.overflow="";
 if(updateUrl){history.pushState({},"",window.location.pathname)}
}
function downloadQr(p){
 const img=document.querySelector("#detailQr img");
 if(!img){alert("QR Code belum tersedia. Periksa koneksi internet lalu coba lagi.");return}
 const a=document.createElement("a");a.href=img.src;a.download=`QR-${p.id}.png`;a.click();
}
document.getElementById("closeModal").addEventListener("click",()=>closeModal());
modal.addEventListener("click",e=>{if(e.target===modal)closeModal()});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&modal.classList.contains("show"))closeModal()});
window.addEventListener("popstate",()=>{const id=new URLSearchParams(location.search).get("plant");if(id)openPlant(id,false);else closeModal(false)});
renderCards();
const initial=new URLSearchParams(location.search).get("plant");if(initial)openPlant(initial,false);
