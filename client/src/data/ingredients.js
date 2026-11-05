const ingredients = [
    {
        id: 1, 
        name: "Chicken",
        imgUrl: "https://foodsafety.asn.au/wp-content/uploads/2016/05/chicken.png"
    },
    {
        id: 2, 
        name: "Beef",
        imgUrl: "https://t3.ftcdn.net/jpg/17/08/11/12/360_F_1708111210_5SuMjBe3vT2C73te770oyMP15tpQAU5H.jpg"
    },
    {
        id: 3, 
        name: "Lamb",
        imgUrl: "https://static.vecteezy.com/system/resources/previews/056/665/288/large_2x/fresh-rack-of-lamb-raw-mutton-meat-for-chops-steaks-on-steel-tray-isolated-on-white-background-top-view-photo.jpg"
    },
    {
        id: 4, 
        name: "Salmon",
        imgUrl: "https://www.mashed.com/img/gallery/can-you-eat-raw-salmon/intro-1569015340.jpg"
    },
    {
        id: 5, 
        name: "Shrimp",
        imgUrl: "https://www.thespruceeats.com/thmb/0gsV1UBQRHLatCeepQ2rrr0sDNo=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/rawshrimp_getty2400-56a498603df78cf77283283c.jpg"
    },
    {
        id: 6, 
        name: "Tofu",
        imgUrl: "https://cdn.apartmenttherapy.info/image/upload/f_jpg,q_auto:eco,c_fill,g_auto,w_1500,ar_4:3/k%2Farchive%2F249f12fcc476b9cce640f6d3689efa89be8ac615"
    },
    {
        id: 7, 
        name: "Egg",
        imgUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSRV9jtWrcOUrm1EGm1-ijHFc31FByFHR5Y7y6o7ZKEJy7O1_XRbLyONVs&s=10"
    },
    {
        id: 8, 
        name: "Tuna",
        imgUrl: "https://www.oceansideseafood.com/cdn/shop/files/yellowfin-tuna-steaks-shopping-square_bed4a2fe-382f-4db1-b34a-ac4cafc7ae95.png?v=1784912374"
    },
    {
        id: 9, 
        name: "Pumpkin",
        imgUrl: "https://media.lacucinaitaliana.com/photos/5fa977ae545651e927c534f0/4:5/h_800,c_limit/raw%20pumpkin%205.jpg"
    },
    {
        id: 10, 
        name: "Carrot",
        imgUrl: "https://balifoodstore.com/512-full_default/carrot-import.jpg"
    },
    {
        id: 11, 
        name: "Broccoli",
        imgUrl: "https://www.sharbatlyfruit.com/fruits/media-gallery/Broccoli%20green_2.jpg"
    },
    {
        id: 12, 
        name: "Spinach",
        imgUrl: "https://panzers.co.uk/wp-content/uploads/2021/05/643.jpg"
    },
    {
        id: 13, 
        name: "Potato",
        imgUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTmOUz03sixNAATXOSp2j16wQyYNmOO9FTY3znTqqbRK1CB2rkzkICjyk8&s=10"
    },
    {
        id: 14, 
        name: "Cabbage",
        imgUrl: "https://www.organicfeast.com.au/assets/full/70002.png?20200714031715"
    },
    {
        id: 15, 
        name: "Mushroom",
        imgUrl: "https://images.immediate.co.uk/production/volatile/sites/30/2026/01/Hero-965cf40.jpg?resize=1366,1242"
    },
    {
        id: 16, 
        name: "Tomato",
        imgUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRJWyg0OfmHvdQfQHqw_0LFGiM-kijpbnigwHd7sZRNKQ&s=10"
    },
    {
        id: 17, 
        name: "Onion",
        imgUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQG2oi-6S2iRSX7Jx6SnwYW6OjChk6vqLXCJWBQrDcXDTrogzvOYl6XRbc&s=10"
    },
    {
        id: 18, 
        name: "Cucumber",
        imgUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTFzuaJnzLiHdLhaZcA6tF0JfHQeYVmNXa32zx95dJdGP_GV7dAHqbd-r0&s=10"
    },
    {
        id: 19, 
        name: "Garlic",
        imgUrl: "https://www.producemarketguide.com/media/user_5q6Kv4eMkN/286/garlic_commodity-page.png"
    },
    {
        id: 20, 
        name: "Ginger",
        imgUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQwVSx7HoXPw5dFoh10rdp4UNBJEdBvKOZR1XwYUCl8he79etWt886PQxA&s=10"
    },
    {
        id: 21, 
        name: "Cheese",
        imgUrl: "https://www.schultzscheese.com/wp-content/uploads/2015/06/swiss.jpg"
    },
    {
        id: 22, 
        name: "Milk",
        imgUrl: "https://www.cardiosmart.org/images/default-source/news-article-images/70545718.tmb-dtl-news-a.jpg?sfvrsn=b5c370e0_2"
    },
    {
        id: 23, 
        name: "Butter",
        imgUrl: "https://storage.googleapis.com/logi-ingredient-images/thumbnails/butter_thumb.webp"
    },
    {
        id: 24, 
        name: "Rice",
        imgUrl: "https://healthynibblesandbits.com/wp-content/uploads/2018/10/Jasmine-Rice-FF.jpg"
    },
    {
        id: 25, 
        name: "Pasta",
        imgUrl: "https://media.istockphoto.com/id/168492383/photo/pasta-tubes-penne.jpg?s=612x612&w=0&k=20&c=YDW4f1_ziPitVqqYfAkpr1rh9XBXsUpI_uHqTkZ6fPs="
    },
    {
        id: 26, 
        name: "Flour",
        imgUrl: "https://samsungfood.com/wp-content/uploads/2023/10/shutterstock_1723548994-1024x765.jpg"
    },
    {
        id: 27, 
        name: "Lemon",
        imgUrl: "https://cdn-jpr.jawapos.com/images/25/2024/05/24/IMG-20240524-WA0068-3017566926.jpg"
    },
    {
        id: 28, 
        name: "Avocado",
        imgUrl: "https://cdn.britannica.com/72/170772-050-D52BF8C2/Avocado-fruits.jpg"
    },
    {
        id: 29, 
        name: "Corn",
        imgUrl: "https://5.imimg.com/data5/SELLER/Default/2026/6/614652742/YH/AJ/MG/238352610/yellow-corn.png"
    }
    ,
    {
        id: 30, 
        name: "Peas",
        imgUrl: "https://leaffyco.com/wp-content/uploads/2025/05/Peas-Seeds_1.webp"
    },
    {
        id: 31, 
        name: "EggPlant",
        imgUrl: "https://www.veggycation.com.au/siteassets/veggycationvegetable/eggplant.jpg"
    },
    {
        id: 32, 
        name: "Chili",
        imgUrl: "https://balifoodstore.com/519-large_default/chili-red-big-.jpg"
    }

]

export default ingredients