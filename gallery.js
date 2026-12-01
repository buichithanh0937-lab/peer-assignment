// Gọi khi chuột đi vào ảnh (mouseover) hoặc ảnh nhận focus (Tab)
function upDate(previewPic) {
  // 3a. Kiểm tra sự kiện có chạy không
  console.log("upDate was triggered");

  // 3b. In thông tin của ảnh để kiểm tra
  console.log("alt: " + previewPic.alt);
  console.log("src: " + previewPic.src);

  var box = document.getElementById("image");

  // 3c. Đổi chữ của div#image thành alt của ảnh
  box.innerHTML = previewPic.alt;

  // 3e. Đổi ảnh nền của div#image thành ảnh đang được trỏ vào
  box.style.backgroundImage = "url('" + previewPic.src + "')";
}

// Gọi khi chuột rời ảnh (mouseleave) hoặc ảnh mất focus (blur)
function unDo() {
  console.log("unDo was triggered");

  var box = document.getElementById("image");

  // 4a. Trả ảnh nền về giá trị ban đầu
  box.style.backgroundImage = "url('')";

  // 4b. Trả chữ về nội dung ban đầu
  box.innerHTML = "Hover over an image below to display here.";
}

// Cho phép dùng phím Tab để focus vào từng ảnh (hỗ trợ bàn phím)
function addTabFocus() {
  var images = document.querySelectorAll(".preview");
  for (var i = 0; i < images.length; i++) {
    images[i].setAttribute("tabindex", "0");
  }
}
