
function upDate(previewPic) {
  console.log("upDate was triggered");
  console.log("alt: " + previewPic.alt);
  console.log("src: " + previewPic.src);

  var box = document.getElementById("image");
  box.innerHTML = previewPic.alt;
  box.style.backgroundImage = "url('" + previewPic.src + "')";
}
function unDo() {
  console.log("unDo was triggered");

  var box = document.getElementById("image");

  box.style.backgroundImage = "url('')";

  box.innerHTML = "Hover over an image below to display here.";
}
function addTabFocus() {
  var images = document.querySelectorAll(".preview");
  for (var i = 0; i < images.length; i++) {
    images[i].setAttribute("tabindex", "0");
  }
}
