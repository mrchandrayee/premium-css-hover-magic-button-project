const offerButton=document.querySelector(".premium-btn");
offerButton.addEventListener("click",()=>{
  const original=offerButton.dataset.originalLabel||"Get Offer";
  offerButton.dataset.originalLabel=original;
  offerButton.querySelector("span").textContent="Offer Selected!";
  window.setTimeout(()=>{offerButton.querySelector("span").textContent=original;},1400);
});
