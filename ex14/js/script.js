const WONDERS = [
  {
    title: "1. Vịnh Hạ Long",
    description: "Gần 2.000 đảo đá vôi, Di sản thiên nhiên thế giới, thuộc Quảng Ninh.",
    image: "images/1-vinh-ha-long.jpg",
    alt: "Toàn cảnh Vịnh Hạ Long với hàng dừa và các đảo đá vôi",
    width: 5683,
    height: 3794
  },
  {
    title: "2. Hang Sơn Đoòng",
    description: "Hang động tự nhiên lớn nhất thế giới, thuộc Quảng Bình.",
    image: "images/2-son-doong.jpg",
    alt: "Bên trong Hang Sơn Đoòng với thảm thực vật và ánh sáng tự nhiên",
    width: 739,
    height: 415
  },
  {
    title: "3. Thác Bản Giốc",
    description: "Thác nước đẹp nhất Việt Nam, nằm ở Cao Bằng.",
    image: "images/3-thac-ban-gioc.jpg",
    alt: "Thác Bản Giốc hùng vĩ giữa núi rừng Cao Bằng",
    width: 800,
    height: 500
  },
  {
    title: "4. Fansipan",
    description: "“Mái nhà Đông Dương”, cao 3.147 m, thuộc Lào Cai.",
    image: "images/4-fansipan.jpg",
    alt: "Đỉnh núi Fansipan ẩn hiện trên biển mây ở Lào Cai",
    width: 330,
    height: 220
  },
  {
    title: "5. Đồng bằng sông Cửu Long",
    description: "Vựa lúa, miệt vườn sông nước trù phú miền Nam.",
    image: "images/5-mekong.jpg",
    alt: "Chợ nổi trên sông nước Đồng bằng sông Cửu Long",
    width: 5184,
    height: 3456
  },
  {
    title: "6. Động Phong Nha",
    description: "Hệ thống hang động kỳ vĩ, Di sản thiên nhiên thế giới.",
    image: "images/6-phong-nha.jpg",
    alt: "Hệ thống thạch nhũ kỳ vĩ trong Động Phong Nha",
    width: 1200,
    height: 715
  }
];

function createWonderCard(wonder) {
  const article = document.createElement("article");
  article.className = "the";

  const figure = document.createElement("figure");
  const img = document.createElement("img");
  img.src = wonder.image;
  img.alt = wonder.alt;
  img.width = wonder.width;
  img.height = wonder.height;
  figure.appendChild(img);

  const body = document.createElement("div");
  body.className = "card-body";

  const heading = document.createElement("h2");
  heading.textContent = wonder.title;

  const paragraph = document.createElement("p");
  paragraph.textContent = wonder.description;

  body.appendChild(heading);
  body.appendChild(paragraph);

  article.appendChild(figure);
  article.appendChild(body);

  return article;
}

function renderWonders() {
  const grid = document.getElementById("wonders-grid");
  if (!grid) {
    return;
  }

  const fragment = document.createDocumentFragment();
  WONDERS.forEach((wonder) => {
    fragment.appendChild(createWonderCard(wonder));
  });
  grid.appendChild(fragment);
}

renderWonders();
