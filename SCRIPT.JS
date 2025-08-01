const templateRadios = document.querySelectorAll('input[name="template"]');
const templateLabels = document.querySelectorAll('.template-thumbnails label');
const previewBtn = document.getElementById("previewBtn");
const downloadBtn = document.getElementById("downloadBtn");
const cvOutput = document.getElementById("cvOutput");
const imageUpload = document.getElementById("imageUpload");
let uploadedImage = "";

// Highlight selected template
templateRadios.forEach((radio, index) => {
  radio.addEventListener("change", () => {
    templateLabels.forEach(label => label.classList.remove("active"));
    templateLabels[index].classList.add("active");
    generateCV();
  });
});
templateLabels[0].classList.add("active");

// Image Upload
imageUpload.addEventListener("change", (event) => {
  const file = event.target.files[0];
  const reader = new FileReader();
  reader.onload = () => { uploadedImage = reader.result; generateCV(); };
  if (file) reader.readAsDataURL(file);
});

// Auto-preview
document.querySelectorAll("#cvForm input, #cvForm textarea").forEach(field => {
  field.addEventListener("input", generateCV);
});

// Preview Button
previewBtn.addEventListener("click", generateCV);

// Generate CV
function generateCV() {
  const data = {
    name: document.getElementById("name").value || "Your Name",
    title: document.getElementById("title").value || "Job Title",
    email: document.getElementById("email").value || "example@email.com",
    phone: document.getElementById("phone").value || "123-456-7890",
    summary: document.getElementById("summary").value || "Professional summary goes here.",
    skills: document.getElementById("skills").value.split(",").map(s => s.trim()).filter(s => s),
    experience: document.getElementById("experience").value || "Work experience here.",
    education: document.getElementById("education").value || "Education details here."
  };

  const template = document.querySelector("input[name='template']:checked").value;
  cvOutput.className = `cv ${template}`;
  cvOutput.innerHTML = renderTemplate(template, data);
  downloadBtn.style.display = "block";
}

// Render templates
function renderTemplate(template, d) {
  switch (template) {
    case "template1": return tpl1(d);
    case "template2": return tpl2(d);
    case "template3": return tpl3(d);
    case "template4": return tpl4(d);
    case "template5": return tpl5(d);
    case "template6": return tpl6(d);
    case "template7": return tpl7(d);
    case "template8": return tpl8(d);
    case "template9": return tpl9(d);
    case "template10": return tpl10(d);
    default: return tpl1(d);
  }
}

// Each template:
function tpl1(d){return`<div class="left">${img()}<h3>Contact</h3><p>${d.email}<br>${d.phone}</p><h3>Skills</h3><ul>${li(d.skills)}</ul><h3>Education</h3><p>${d.education}</p></div><div class="right"><h2>${d.name}</h2><h4>${d.title}</h4><h3>Profile</h3><p>${d.summary}</p><h3>Experience</h3><p>${d.experience}</p></div>`;}
function tpl2(d){return`<h2>${d.name}</h2><p><strong>${d.title}</strong></p>${img()}<p>${d.email} | ${d.phone}</p><h3>Profile</h3><p>${d.summary}</p><h3>Skills</h3><ul>${li(d.skills)}</ul><h3>Experience</h3><p>${d.experience}</p><h3>Education</h3><p>${d.education}</p>`;}
function tpl3(d){return`<div class="left">${img()}<h3>Contact</h3><p>${d.email}<br>${d.phone}</p></div><div class="right"><h2>${d.name}</h2><h4>${d.title}</h4><h3>Profile</h3><p>${d.summary}</p><h3>Skills</h3><ul>${li(d.skills)}</ul><h3>Experience</h3><p>${d.experience}</p><h3>Education</h3><p>${d.education}</p></div>`;}
function tpl4(d){return`<h2>${d.name}</h2><h4>${d.title}</h4>${img()}<p>${d.email} | ${d.phone}</p><h3>Profile</h3><p>${d.summary}</p><h3>Skills</h3><ul>${li(d.skills)}</ul><h3>Experience</h3><p>${d.experience}</p><h3>Education</h3><p>${d.education}</p>`;}
function tpl5(d){return`<div class="left">${img()}<h3>Skills</h3><ul>${li(d.skills)}</ul><h3>Education</h3><p>${d.education}</p></div><div class="right"><h2>${d.name}</h2><h4>${d.title}</h4><p>${d.email} | ${d.phone}</p><h3>Profile</h3><p>${d.summary}</p><h3>Experience</h3><p>${d.experience}</p></div>`;}
function tpl6(d){return`<h2>${d.name}</h2><h4>${d.title}</h4>${img()}<p>${d.email} | ${d.phone}</p><h3>Profile</h3><p>${d.summary}</p><h3>Skills</h3><ul>${li(d.skills)}</ul><h3>Experience</h3><p>${d.experience}</p><h3>Education</h3><p>${d.education}</p>`;}
function tpl7(d){return`<div class="left">${img()}<h3>Contact</h3><p>${d.email}<br>${d.phone}</p></div><div class="right"><h2>${d.name}</h2><h4>${d.title}</h4><h3>Profile</h3><p>${d.summary}</p><h3>Skills</h3><ul>${li(d.skills)}</ul><h3>Experience</h3><p>${d.experience}</p><h3>Education</h3><p>${d.education}</p></div>`;}
function tpl8(d){return`<h2>${d.name}</h2><h4>${d.title}</h4>${img()}<p>${d.email} | ${d.phone}</p><h3>Profile</h3><p>${d.summary}</p><h3>Skills</h3><ul>${li(d.skills)}</ul><h3>Experience</h3><p>${d.experience}</p><h3>Education</h3><p>${d.education}</p>`;}
function tpl9(d){return`<div class="left">${img()}<h3>Contact</h3><p>${d.email}<br>${d.phone}</p></div><div class="right"><h2>${d.name}</h2><h4>${d.title}</h4><h3>Profile</h3><p>${d.summary}</p><h3>Skills</h3><ul>${li(d.skills)}</ul><h3>Experience</h3><p>${d.experience}</p><h3>Education</h3><p>${d.education}</p></div>`;}
function tpl10(d){return`<h2>${d.name}</h2><h4>${d.title}</h4>${img()}<p>${d.email} | ${d.phone}</p><h3>Profile</h3><p>${d.summary}</p><h3>Skills</h3><ul>${li(d.skills)}</ul><h3>Experience</h3><p>${d.experience}</p><h3>Education</h3><p>${d.education}</p>`;}

function li(arr){return arr.map(s=>`<li>${s}</li>`).join("");}
function img(){return uploadedImage?`<img src="${uploadedImage}" class="profile-pic" />`:"";}

// Download A4 PDF
downloadBtn.addEventListener("click", () => {
  html2canvas(cvOutput, { scale: 2 }).then(canvas => {
    const imgData = canvas.toDataURL("image/png");
    const pdf = new jspdf.jsPDF("p","mm","a4");
    const width = pdf.internal.pageSize.getWidth();
    const height = (canvas.height * width) / canvas.width;
    pdf.addImage(imgData,"PNG",0,0,width,height);
    pdf.save("My_CV.pdf");
  });
});
