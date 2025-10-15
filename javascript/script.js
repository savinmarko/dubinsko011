// navbar menja boju pri skrolovanju
window.addEventListener('scroll', function () {
    const nav = document.getElementById('nav');
  
    if (window.scrollY === 0) {
      nav.classList.add('nav-primary');
      nav.classList.remove('nav-secondary');
    } else {
      nav.classList.add('nav-secondary');
      nav.classList.remove('nav-primary');
    }
  });
  //cenovnik
  let vozila = ['Samo sedišta','Malo auto', 'Srednji auto', 'Veliki auto','Autobus (po sedištu)','Kamionska kabina','Kamionska kabina + krevet'];
  let ceneVozila = [3000,4500,5500,6500,300,4000,6000];

  let namestaj = ['Garnitura (po sedećem mestu)','Trosed','Rasklopivi trosed','Dvosed','Rasklopivi trosed','Fotelja','Tabure','Stolica','Tepih','Jastuk'];
  let ceneNamestaja = [500,1700,2000,1500,1800,1000,400,400,300,300];

  let duseci=['Singl (jedna strana)','Singl (obe strane)','Bračni (jedna strana)', 'Bračni (obe strane)','Baby dušek (jedna strana)','Baby dušek (obe strane)','Kolica','Sedište za kola'];
  let ceneDuseka = [1200,1500,1500,1800,500,800,1000,800];
  
  let html = "";
  for (let i = 0; i < vozila.length; i++) {
        html += "<tr class='servicePrice'><td class='ps-2 text-start'>" + vozila[i] + "</td><td class='pe-2 text-end'>" + ceneVozila[i] + "</td></tr>";
}
document.querySelector("#carPrices tbody").innerHTML = html;

 html="";
 for (let i = 0; i < namestaj.length; i++) {
    html += "<tr class='servicePrice'><td class='ps-2 text-start'>" + namestaj[i] + "</td><td class='pe-2 text-end'>" + ceneNamestaja[i] + "</td></tr>";
}
document.querySelector("#furniturePrices tbody").innerHTML = html;

html="";
for (let i = 0; i < duseci.length; i++) {
   html += "<tr class='servicePrice'><td class='ps-2 text-start'>" + duseci[i] + "</td><td class='pe-2 text-end'>" + ceneDuseka[i] + "</td></tr>";
}
document.querySelector("#mattressPrices tbody").innerHTML = html;

// faq

let questions=['Koliko često treba raditi dubinsko pranje nameštaja?','Da li su sredstva koja koristite bezbedna?','Da li moram da pomeram nameštaj pre dolaska?','Da li mogu da vozim kola odmah posle tretmana?','Uklanjate li neprijatne mirise (duvan, hrana itd.)?','Koliko traje sušenje automobila i nameštaja?','Kako da naručim dubinsko čišćenje u Beogradu?'];
let answers=['Preporučuje se jednom do dva puta godišnje, a češće ako imate malu decu, kućne ljubimce ili probleme sa alergijama.','Da, koristimo isključivo profesionalna, ekološki prihvatljiva sredstva koja su bezbedna za decu i kućne ljubimce.','Ne morate. Naš tim će sve organizovati i pomeriti prema potrebi uz maksimalnu pažnju prema vašem prostoru.',' Možete, ali je preporučljivo da sedišta ostanu bez dodatnog opterećenja dok se ne osuše u potpunosti.',' Da, uz dubinsko pranje i dodatne tretmane možemo značajno umanjiti ili potpuno ukloniti neprijatne mirise.','Sušenje automobila i nameštaja nakon dubinskog pranja obično traje između 4 i 8 sati, u zavisnosti od uslova kao što su temperatura, vlažnost vazduha i ventilacija prostora. Naše profesionalne mašine uklanjaju većinu vlage, ali je važno da površine ostanu dobro provetrene kako bi se potpuno osušile i bile spremne za upotrebu.','Vaš termin dubinskog čišćenja možete zakazati pozivom na 060312323. Nemamo radno vreme, za vreme i mesto se dogovaramo.'];

html="";

for(let i=0;i<questions.length; i++) {
  console.log(i)
  html+='<div class="qanda my-2"><div class="question w-100 d-flex justify-content-between p-3 bg-smoke-color border-bottom border-end"><h5 class="m-0">'+questions[i]+'</h5><i class="fa fa-chevron-down"></i></div><div class="answer">'+answers[i]+'</div></div>'
}
document.querySelector(".questions").innerHTML=html;

const qandas = document.querySelectorAll('.qanda');

qandas.forEach(item => {
  const question = item.querySelector('.question');
  const answer = item.querySelector('.answer');

  // Inicijalno sakrij answer
  answer.style.maxHeight = '0';
  answer.style.overflow = 'hidden';
  answer.style.transition = 'max-height 0.3s ease';

  question.addEventListener('click', () => {
    const isOpen = answer.style.maxHeight !== '0px' && answer.style.maxHeight !== '';

    // Prvo zatvori sve ostale
    qandas.forEach(otherItem => {
      if (otherItem !== item) {
        const otherAnswer = otherItem.querySelector('.answer');
        otherAnswer.style.maxHeight = '0';
        otherItem.querySelector('.fa').classList.remove('fa-chevron-up');
        otherItem.querySelector('.fa').classList.add('fa-chevron-down');
      }
    });

    if (isOpen) {
      // Zatvori ovaj
      answer.style.maxHeight = '0';
      question.querySelector('.fa').classList.remove('fa-chevron-up');
      question.querySelector('.fa').classList.add('fa-chevron-down');
    } else {
      // Otvori ovaj - postavi maxHeight na scrollHeight za animaciju
      answer.style.maxHeight = answer.scrollHeight + 'px';
      question.querySelector('.fa').classList.remove('fa-chevron-down');
      question.querySelector('.fa').classList.add('fa-chevron-up');
    }
  });
});
