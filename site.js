// Central place for personal links. Replace the TODO values.
const SITE = {
  linkedin: "https://www.linkedin.com/in/cecilclarke/",
  credly:   "https://www.credly.com/users/cecil-clarke/badges",
  resumePdf:"assets/resume.pdf",
  trackerUrl:"https://cclarke88.github.io/Amtrak-NEC-Tracker/", // live project site (from tracker README)
  // Add certs here: {name, issuer, url (Credly badge link), img (Credly badge image or local file)}
  certs: [
      {
          "name": "AWS Certified Generative AI Developer - Professional",
          "issuer": "AWS",
          "url": "https://www.credly.com/badges/12270f45-4de3-4216-ad36-8dfe62b8109f",
          "img": "https://images.credly.com/images/52c6e5ac-9516-4944-a4df-e31b23c9bbf2/blob",
      "expires": "June 2029"
    },
      {
          "name": "AWS Certified Machine Learning – Specialty",
          "issuer": "AWS",
          "url": "https://www.credly.com/badges/6ba3199a-6530-4419-98c6-d47b760523f4",
          "img": "https://images.credly.com/images/778bde6c-ad1c-4312-ac33-2fa40d50a147/image.png",
      "expires": "August 2027"
    },
      {
          "name": "AWS Certified Solutions Architect – Professional",
          "issuer": "AWS",
          "url": "https://www.credly.com/badges/38353959-765a-4a34-bbcf-de644b31d560",
          "img": "https://images.credly.com/images/2d84e428-9078-49b6-a804-13c15383d0de/image.png",
      "expires": "October 2027"
    },
      {
          "name": "AWS Certified Developer – Associate",
          "issuer": "AWS",
          "url": "https://www.credly.com/badges/78009c82-826e-4d88-8a3d-13b6cf66dafa",
          "img": "https://images.credly.com/images/b9feab85-1a43-4f6c-99a5-631b88d5461b/image.png",
      "expires": "July 2027"
    },
      {
          "name": "AWS Certified Solutions Architect – Associate",
          "issuer": "AWS",
          "url": "https://www.credly.com/badges/e8fd3167-251e-42c3-8845-1bad4119e26d",
          "img": "https://images.credly.com/images/0e284c3f-5164-4b21-8660-0d84737941bc/image.png",
      "expires": "October 2027"
    },
      {
          "name": "Certified Information Systems Security Professional (CISSP)",
          "issuer": "ISC2",
          "url": "https://www.credly.com/badges/c22000ee-326a-4861-8b3a-bf4005556d21",
          "img": "https://images.credly.com/images/de7e10b8-25a9-420b-834c-1e9cffd3b2fa/image.png",
      "expires": "April 2029"
    }
  ]
};
const NAV=[["index.html","Home"],["about.html","About"],["genai.html","GenAI & Agentic AI"],["quantum.html","Quantum"],["tracker.html","NEC Tracker"],["assistant.html","Assistant"]];
function chrome(){
  const here=location.pathname.split("/").pop()||"index.html";
  document.querySelector("header.site").innerHTML=
   `<div class="in"><a class="brand" href="index.html">Clarke <span>Enterprise</span> Solutions</a><nav>`+
   NAV.map(([h,t])=>`<a href="${h}" class="${h===here?"active":""}">${t}</a>`).join("")+`</nav></div>`;
  document.querySelector("footer").innerHTML=
   `© ${new Date().getFullYear()} Clarke Enterprise Solutions · <a href="${SITE.linkedin}" target="_blank" rel="noopener">LinkedIn</a> · <a href="${SITE.credly}" target="_blank" rel="noopener">Credly</a>`;
  document.querySelectorAll("[data-linkedin]").forEach(a=>a.href=SITE.linkedin);
  document.querySelectorAll("[data-credly]").forEach(a=>a.href=SITE.credly);
  document.querySelectorAll("[data-resume]").forEach(a=>a.href=SITE.resumePdf);
  document.querySelectorAll("[data-tracker]").forEach(a=>a.href=SITE.trackerUrl);
  const c=document.getElementById("certs");
  if(c) c.innerHTML=SITE.certs.map(x=>`<a class="cert" href="${x.url}" target="_blank" rel="noopener" title="Verify on Credly"><div class="icon">${x.img?`<img src="${x.img}" alt="${x.name}">`:"🎓"}</div>${x.name}<br><small>${x.issuer}${x.expires?`<br>Valid through ${x.expires}`:""}</small></a>`).join("");
}
document.addEventListener("DOMContentLoaded",chrome);
