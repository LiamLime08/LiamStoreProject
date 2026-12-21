document.addEventListener("DOMContentLoaded", () => {
    var menu = document.querySelector("nav");
    var links = document.querySelectorAll("nav a");

    menu.addEventListener("click", (event) => {
        if (!event.target.closest(".fa-bars")) {
            return;
        }

        links.forEach((a) => {
            a.classList.toggle("menu");
        });
    });
    let itemList = CreateDataBase();
    let thisItem = itemList[0];
    let itemName = document.querySelector(".itemDetails h2");
    itemName.innerText = thisItem.name;

    let itemImg = document.querySelector(".itemDetails img");
    itemImg.src = thisItem.imgSrc;
    itemImg.alt = thisItem.altText;
});

function CreateDataBase() {
    let items = [];

    let item1 = {
        id: 1,
        name: "Lime Original",
        description:
            "En helt vanlig lime med extra saftighet och syrlighet. Självklart hållbart odlad i Falköping.",
        price: 29,
        imgSrc: "imgs/Lime.png",
        altText: "Vanlig grön lime",
    };
    items.push(item1);

    let item2 = {
        id: 2,
        name: "Lime Lila",
        description:
            "En helt vanlig lime med extra saftighet och syrlighet. Självklart hållbart odlad i Falköping.",
        price: 39,
        imgSrc: "imgs/Lime lila.png",
        altText: "Lila lime",
    };
    items.push(item2);

    let item3 = {
        id: 3,
        name: "Lime Blå",
        description:
            "En mycket sällsynt blå lime med extra saftighet och syrlighet. Självklart hållbart odlad i Falköping.",
        price: 149,
        imgSrc: "imgs/Lime blå.png",
        altText: "Blå lime",
    };
    items.push(item3);

    let item4 = {
        id: 4,
        name: "Lime Gul",
        description:
            "En gul lime med extra saftighet och syrlighet. Som absolut inte får förväxlas med en citron. Självklart hållbart odlad i Falköping.",
        price: 34,
        imgSrc: "imgs/Lime gul.png",
        altText: "Gul lime",
    };
    items.push(item4);

    let item5 = {
        id: 5,
        name: "Lime Svart",
        description:
            "En mycket ovanlig svart lime med extra saftighet och syrlighet. Självklart hållbart odlad i Falköping.",
        price: 99,
        imgSrc: "imgs/Lime svart.png",
        altText: "Svart lime",
    };
    items.push(item5);

    let item6 = {
        id: 6,
        name: "Lime Röd",
        description:
            "En läskigt röd lime som passar perfekt på mörka halloween kvällar. Givetvis har limen extra saftighet och syrlighet. Självklart hållbart odlad i Falköping.",
        price: 69,
        imgSrc: "imgs/Lime röd.png",
        altText: "Röd lime",
    };
    items.push(item6);

    return items;
}
