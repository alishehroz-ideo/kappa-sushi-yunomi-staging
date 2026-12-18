window.yokochoShops=[["第1区間","かっぱ寿司"],["第2区間","かっぱ寿司"],["第3区間","かっぱ寿司"],["第4区間","かっぱ寿司"],["第5区間","かっぱ寿司"],["第6区間","かっぱ寿司"],["第7区間","かっぱ寿司"],["第8区間","かっぱ寿司"],["第9区間","かっぱ寿司"],["第10区間","かっぱ寿司"],["第11区間","かっぱ寿司"],["第12区間","かっぱ寿司"],["第13区間","かっぱ寿司"],["第14区間","かっぱ寿司"],["第15区間","かっぱ寿司"],["第16区間","かっぱ寿司"],["第17区間","かっぱ寿司"],["第18区間","かっぱ寿司"],["第19区間","かっぱ寿司"],["第20区間","かっぱ寿司"]];
(()=>{const strip=document.getElementById('shop-strip');strip.replaceChildren();
window.yokochoShops.forEach((data,i)=>{const bay=document.createElement('div');bay.className='shop-bay';bay.dataset.shop=String(i);window.yokochoAssets.attach(i,bay);bay.setAttribute('aria-label',data[0]);
strip.append(bay);
const option=document.createElement('option');option.value=i;option.textContent=String(i+1).padStart(2,'0')+' · '+data[0];document.getElementById('shop-select').append(option);
});})();
