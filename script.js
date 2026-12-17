const products = [
  // 1. قسم الكب كيك (5 منتجات)
  {
    id: 1,
    name: "كب كيك فانيليا وكريمة التوت",
    category: "كب كيك",
    price: 45,
    desc: "كيك فانيليا هش مغطى بكريمة الزبدة الفاتحة وحبات التوت الطازج.",
    image: "img/توت.jfif"
  },
  {
    id: 2,
    name: "كب كيك شوكولاتة فادج",
    category: "كب كيك",
    price: 50,
    desc: "كب كيك شوكولاتة داكنة غنية مع طبقة جاناش ناعمة.",
    image: "img/شيكولاتة.jfif"
  },
  {
    id: 3,
    name: "كب كيك ريد فيلفيت",
    category: "كب كيك",
    price: 55,
    desc: "كلاسيك ريد فيلفيت مع كريمة الجبن الكريمي الخفيفة.",
    image: "img/ريد فلفت.jfif"
  },
  {
    id: 4,
    name: "كب كيك لوتس وكراميل",
    category: "كب كيك",
    price: 55,
    desc: "كب كيك هش محشو بصوص الكراميل ومغطى بكريمة اللوتس وبسكويت مقرمش.",
    image: "img/كراميل.jfif"
  },
  {
    id: 5,
    name: "كب كيك ليمون وميرينج",
    category: "كب كيك",
    price: 48,
    desc: "نكهة ليمون منعشة مع طبقة ميرينج خفيفة ومحمرة بلطف.",
    image: "img/ليمون.jfif"
  },

  // 2. قسم الدونات (5 منتجات)
  {
    id: 6,
    name: "دونات جليز وردي",
    category: "دونات",
    price: 35,
    desc: "دونات طرية مغموسة في جليز الفراولة الوردي مع رشة سبرينكلز.",
    image: "img/6.jfif"
  },
  {
    id: 7,
    name: "دونات بالكراميل",
    category: "دونات",
    price: 40,
    desc: "دونات محمصة خفيفة مغطاة بالشوكولاتة وشرائح اللوز.",
    image: "img/10.jfif"
  },
  {
    id: 8,
    name: "دونات توت",
    category: "دونات",
    price: 30,
    desc: "دونات كلاسيكية هشة مغلفة بمزيج السكر الناعم والقرفة.",
    image: "img/donut.jfif"
  },
  {
    id: 9,
    name: "دونات أوريو وكريمة",
    category: "دونات",
    price: 42,
    desc: "دونات محشوة بالكريمة البيضاء ومزينة بقطع بسكويت الأوريو.",
    image: "img/9.jfif"
  },
  {
    id: 10,
    name: "دونات فستق وشوكولاتة بيضاء",
    category: "دونات",
    price: 45,
    desc: "دونات فاخرة مغطاة بالشوكولاتة البيضاء ورشة فستق مجروش.",
    image: "img/7.jfif"
  },

  // 3. قسم الوافل (5 منتجات)
  {
    id: 11,
    name: "وافل بلجيكي بالفراولة والكريمة",
    category: "وافل",
    price: 75,
    desc: "وافل مقرمش من الخارج وطري من الداخل مع كريمة مخفوقة وفراولة طازجة.",
    image: "img/11.jfif"
  },
  {
    id: 12,
    name: "وافل شوكولاتة وموز",
    category: "وافل",
    price: 80,
    desc: "وافل دافئ مغطى بصوص الشوكولاتة الفاتحة وشرائح الموز.",
    image: "img/12.jfif"
  },
  {
    id: 13,
    name: "وافل مابل سيرب وعسل",
    category: "وافل",
    price: 65,
    desc: "وافل كلاسيكي خفيف يقدم مع شراب القيقب والزبدة الطرية.",
    image: "img/13.jfif"
  },
  {
    id: 14,
    name: "وافل توت أزرق وآيس كريم",
    category: "وافل",
    price: 85,
    desc: "وافل دافئ مع بولة آيس كريم فانيليا وصوص التوت الأزرق.",
    image: "img/14.jfif"
  },
  {
    id: 15,
    name: "وافل كراميل مملح وبندق",
    category: "وافل",
    price: 82,
    desc: "وافل مقرمش مزين بصوص السولتد كراميل وحبات البندق المحمص.",
    image: "img/15.jfif"
  },

  // 4. قسم التشيز كيك (5 منتجات)
  {
    id: 16,
    name: "تشيز كيك توت أزرق وفراولة",
    category: "تشيز كيك",
    price: 85,
    desc: "طبقة جبن كريمية ناعمة على قاعدة بسكويت مع صوص التوت الفاتح.",
    image: "img/16.jfif"
  },
  {
    id: 17,
    name: " تشيز كيك كريز",
    category: "تشيز كيك",
    price: 90,
    desc: "تشيز كيك مخبوزة بقوام كريمي غني جداً من الداخل.",
    image: "img/17.jfif"
  },
  {
    id: 18,
    name: "تشيز كيك ليمون ",
    category: "تشيز كيك",
    price: 75,
    desc: "نكهة حمضية منعشة متوازنة مع قوام كريمي خفيف.",
    image: "img/18.jfif"
  },
  {
    id: 19,
    name: "تشيز كيك مانجو",
    category: "تشيز كيك",
    price: 80,
    desc: "تشيز كيك باردة بطبقة غنية من صوص المانجو الطبيعي وقطع المانجو.",
    image: "img/19.jfif"
  },
  {
    id: 20,
    name: "تشيز كيك أوريو وشوكولاتة",
    category: "تشيز كيك",
    price: 85,
    desc: "قاعدة بسكويت أوريو مع كريمة غنية وطبقة جاناش شوكولاتة ناعمة.",
    image: "img/20.jfif"
  }
];

function renderProducts(list, containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.innerHTML = "";

  if (list.length === 0) {
    container.innerHTML = `<div class="no-results">عذراً، لم نجد حلويات تطابق بحثك. جربي كلمة مثل "كب كيك" أو "دونات" أو "وافل" أو "تشيز كيك".</div>`;
    return;
  }

  list.forEach((item) => {
    const card = document.createElement("div");
    card.className = "product-card";
    card.innerHTML = `
      <img src="${item.image}" alt="${item.name}">
      <div class="product-info">
        <span class="category">${item.category}</span>
        <h3>${item.name}</h3>
        <p class="desc">${item.desc}</p>
        <div class="product-footer">
          <span class="price">${item.price} ج.م</span>
          <button class="btn" onclick="addToCart('${item.name}')">أضف للسلة</button>
        </div>
      </div>
    `;
    container.appendChild(card);
  });
}

function addToCart(productName) {
  if (productName) {
    alert(`تمت إضافة "${productName}" إلى سلة التسوق بنجاح!`);
  } else {
    alert("تعذر إضافة المنتج، حاولي مرة أخرى.");
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const pageCategory = document.body.dataset.category;
  const container = document.getElementById("productsContainer");
  const searchInput = document.getElementById("searchInput");

  let defaultProducts = products;
  if (pageCategory && pageCategory !== "all" && pageCategory !== "contact") {
    defaultProducts = products.filter((p) => p.category === pageCategory);
  }

  if (container && pageCategory !== "contact") {
    renderProducts(defaultProducts, "productsContainer");
  }

  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      const query = e.target.value.trim().toLowerCase();

      if (query === "") {
        if (pageCategory === "contact") {
          container.innerHTML = "";
        } else {
          renderProducts(defaultProducts, "productsContainer");
        }
        return;
      }

      const filtered = products.filter(
        (item) =>
          item.name.toLowerCase().includes(query) ||
          item.category.toLowerCase().includes(query) ||
          item.desc.toLowerCase().includes(query)
      );

      renderProducts(filtered, "productsContainer");
    });
  }
});