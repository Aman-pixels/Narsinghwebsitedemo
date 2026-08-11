import os

products = [
    {
        "id": "prod-01",
        "name": "Floral Embroidered Festive Suit Set",
        "category": "Women",
        "price": "₹1,899",
        "image": "/products/item_01.jpg",
        "description": "Premium viscose ethnic suit set with intricate embroidery and matching dupatta.",
        "whatsappMessage": "Hi Narsingh Wholesaler, I am interested in inquiring about item_01 (Floral Embroidered Festive Suit Set)."
    },
    {
        "id": "prod-02",
        "name": "Men's Casual Printed Cotton Shirt",
        "category": "Men",
        "price": "₹899",
        "image": "/products/item_02.jpg",
        "description": "Breathable 100% combed cotton casual shirt with contemporary print detailing.",
        "whatsappMessage": "Hi Narsingh Wholesaler, I would like details on item_02 (Men's Casual Printed Cotton Shirt)."
    },
    {
        "id": "prod-03",
        "name": "Traditional Hand-Worked Suit",
        "category": "Women",
        "price": "₹2,199",
        "image": "/products/item_03.jpg",
        "description": "Rich fabric with detailed neck embroidery and scalloped border dupatta.",
        "whatsappMessage": "Hi Narsingh Wholesaler, please send price details for item_03 (Traditional Hand-Worked Suit)."
    },
    {
        "id": "prod-04",
        "name": "Graphic Oversized Streetwear Tee",
        "category": "Men",
        "price": "₹599",
        "image": "/products/item_04.jpg",
        "description": "240 GSM heavy cotton streetwear tee with relaxed drop shoulder fit.",
        "whatsappMessage": "Hi Narsingh Wholesaler, I am interested in item_04 (Graphic Oversized Tee)."
    },
    {
        "id": "prod-05",
        "name": "Pastel Designer Suit & Dupatta Set",
        "category": "Women",
        "price": "₹1,799",
        "image": "/products/item_05.jpg",
        "description": "Soft pastel shade suit with fine threadwork for festive retail & wholesale.",
        "whatsappMessage": "Hi Narsingh Wholesaler, please share details for item_05 (Pastel Designer Suit Set)."
    },
    {
        "id": "prod-06",
        "name": "Kids Festive Kurta Ensemble",
        "category": "Kids",
        "price": "₹999",
        "image": "/products/item_06.jpg",
        "description": "Soft cotton-lined festive kurta set designed for young boys & girls.",
        "whatsappMessage": "Hi Narsingh Wholesaler, I want to inquire about item_06 (Kids Festive Kurta Ensemble)."
    },
    {
        "id": "prod-07",
        "name": "Relaxed Fit Denim Jeans",
        "category": "Women",
        "price": "₹1,299",
        "image": "/products/item_07.jpg",
        "description": "Light wash high-waisted denim jeans with fine detailing.",
        "whatsappMessage": "Hi Narsingh Wholesaler, please send size details for item_07 (Relaxed Fit Denim Jeans)."
    },
    {
        "id": "prod-08",
        "name": "Sleeve-Pattern Zip Track Jacket",
        "category": "Men",
        "price": "₹1,699",
        "image": "/products/item_08.jpg",
        "description": "Black zip-front jacket with geometric contrast pattern on the arms.",
        "whatsappMessage": "Hi Narsingh Wholesaler, I want wholesale rates for item_08 (Sleeve-Pattern Track Jacket)."
    },
    {
        "id": "prod-09",
        "name": "Embroidered Viscose Kurti",
        "category": "Women",
        "price": "₹1,199",
        "image": "/products/item_09.jpg",
        "description": "Everyday wear embroidered kurti with mandarin collar.",
        "whatsappMessage": "Hi Narsingh Wholesaler, I want to order item_09 (Embroidered Viscose Kurti)."
    },
    {
        "id": "prod-10",
        "name": "Men's Textured Cotton Shirt",
        "category": "Men",
        "price": "₹949",
        "image": "/products/item_10.jpg",
        "description": "Minimalist textured weave shirt for casual & semi-formal wear.",
        "whatsappMessage": "Hi Narsingh Wholesaler, please share sizes for item_10 (Men's Textured Cotton Shirt)."
    },
    {
        "id": "prod-11",
        "name": "Printed Festive Lehenga Choli",
        "category": "Women",
        "price": "₹3,499",
        "image": "/products/item_11.jpg",
        "description": "Vibrant festive printed lehenga with embroidered blouse and organza dupatta.",
        "whatsappMessage": "Hi Narsingh Wholesaler, please send details for item_11 (Printed Festive Lehenga Choli)."
    },
    {
        "id": "prod-12",
        "name": "Kids Party Wear Outfit",
        "category": "Kids",
        "price": "₹899",
        "image": "/products/item_12.jpg",
        "description": "Comfortable & durable festive clothing for young kids.",
        "whatsappMessage": "Hi Narsingh Wholesaler, I want details on item_12 (Kids Party Wear Outfit)."
    },
    {
        "id": "prod-13",
        "name": "Designer Cotton Streetwear Cap",
        "category": "Accessories",
        "price": "₹399",
        "image": "/products/item_13.jpg",
        "description": "Embroidered graphic cotton twill baseball cap in daily colorways.",
        "whatsappMessage": "Hi Narsingh Wholesaler, please share catalog for item_13 (Designer Cap)."
    },
    {
        "id": "prod-14",
        "name": "Handworked Silk Suit Set",
        "category": "Women",
        "price": "₹2,299",
        "image": "/products/item_14.jpg",
        "description": "Pure silk blend suit with hand zardosi neckline embroidery.",
        "whatsappMessage": "Hi Narsingh Wholesaler, please send info for item_14 (Handworked Silk Suit Set)."
    },
    {
        "id": "prod-15",
        "name": "Men's Urban Cargo Trousers",
        "category": "Men",
        "price": "₹1,399",
        "image": "/products/item_15.jpg",
        "description": "Multi-pocket durable cotton twill cargo trousers.",
        "whatsappMessage": "Hi Narsingh Wholesaler, I am interested in item_15 (Men's Urban Cargo Trousers)."
    },
    {
        "id": "prod-16",
        "name": "Printed Cotton Anarkali Suit",
        "category": "Women",
        "price": "₹1,699",
        "image": "/products/item_16.jpg",
        "description": "Flare silhouette printed cotton anarkali with matching pants.",
        "whatsappMessage": "Hi Narsingh Wholesaler, please share item_16 (Printed Cotton Anarkali Suit)."
    },
    {
        "id": "prod-17",
        "name": "Boys Denim & Tee Combo",
        "category": "Kids",
        "price": "₹799",
        "image": "/products/item_17.jpg",
        "description": "Soft stretch denim and graphic cotton tee pack for boys.",
        "whatsappMessage": "Hi Narsingh Wholesaler, please send size sheet for item_17 (Boys Denim & Tee Combo)."
    },
    {
        "id": "prod-18",
        "name": "Woven Kashmiri Style Dupatta",
        "category": "Accessories",
        "price": "₹699",
        "image": "/products/item_18.jpg",
        "description": "Intricate jacquard woven Kashmiri paisley pattern dupatta.",
        "whatsappMessage": "Hi Narsingh Wholesaler, please send colors for item_18 (Woven Kashmiri Dupatta)."
    },
    {
        "id": "prod-19",
        "name": "Heavy Embroidered Bridal Suit",
        "category": "Women",
        "price": "₹3,999",
        "image": "/products/item_19.jpg",
        "description": "Heavy wedding collection suit with intricate thread & sequin embellishments.",
        "whatsappMessage": "Hi Narsingh Wholesaler, I want details for item_19 (Heavy Embroidered Bridal Suit)."
    },
    {
        "id": "prod-20",
        "name": "Men's Slim Fit Chino Trousers",
        "category": "Men",
        "price": "₹1,199",
        "image": "/products/item_20.jpg",
        "description": "Stretch cotton chino trousers for smart casual wear.",
        "whatsappMessage": "Hi Narsingh Wholesaler, please send sizes for item_20 (Men's Slim Fit Chino Trousers)."
    },
    {
        "id": "prod-21",
        "name": "Printed Georgette Suit Set",
        "category": "Women",
        "price": "₹1,599",
        "image": "/products/item_21.jpg",
        "description": "Lightweight georgette suit with digital floral prints.",
        "whatsappMessage": "Hi Narsingh Wholesaler, please send colors for item_21 (Printed Georgette Suit Set)."
    },
    {
        "id": "prod-22",
        "name": "Girls Festive Frock Dress",
        "category": "Kids",
        "price": "₹849",
        "image": "/products/item_22.jpg",
        "description": "Layered net & satin festive frock dress for young girls.",
        "whatsappMessage": "Hi Narsingh Wholesaler, I am interested in item_22 (Girls Festive Frock Dress)."
    },
    {
        "id": "prod-23",
        "name": "Embroidered Cotton Stole / Shawl",
        "category": "Accessories",
        "price": "₹499",
        "image": "/products/item_23.jpg",
        "description": "Soft cotton stole with border embroidery.",
        "whatsappMessage": "Hi Narsingh Wholesaler, please send details for item_23 (Embroidered Cotton Stole)."
    },
    {
        "id": "prod-24",
        "name": "Jaipuri Block Print Suit",
        "category": "Women",
        "price": "₹1,399",
        "image": "/products/item_24.jpg",
        "description": "Authentic cotton Jaipuri hand-block print suit with Kota dupatta.",
        "whatsappMessage": "Hi Narsingh Wholesaler, I want to inquire about item_24 (Jaipuri Block Print Suit)."
    },
    {
        "id": "prod-25",
        "name": "Men's Oversized Graphic Sweatshirt",
        "category": "Men",
        "price": "₹1,499",
        "image": "/products/item_25.jpg",
        "description": "Fleece-lined heavy cotton sweatshirt with chest graphic.",
        "whatsappMessage": "Hi Narsingh Wholesaler, please send wholesale rates for item_25 (Men's Oversized Sweatshirt)."
    },
    {
        "id": "prod-26",
        "name": "Designer Velvet Party Suit",
        "category": "Women",
        "price": "₹2,899",
        "image": "/products/item_26.jpg",
        "description": "Rich micro-velvet suit set with gold zari embroidery.",
        "whatsappMessage": "Hi Narsingh Wholesaler, please send info for item_26 (Designer Velvet Party Suit)."
    },
    {
        "id": "prod-27",
        "name": "Kids Traditional Kurta Pyjama",
        "category": "Kids",
        "price": "₹699",
        "image": "/products/item_27.jpg",
        "description": "Soft pure cotton traditional kurta pyjama set for boys.",
        "whatsappMessage": "Hi Narsingh Wholesaler, I want size options for item_27 (Kids Traditional Kurta Pyjama)."
    },
    {
        "id": "prod-28",
        "name": "Silk Tissue Scalloped Dupatta",
        "category": "Accessories",
        "price": "₹599",
        "image": "/products/item_28.jpg",
        "description": "Metallic sheen silk tissue dupatta with scalloped borders.",
        "whatsappMessage": "Hi Narsingh Wholesaler, please share colors for item_28 (Silk Tissue Scalloped Dupatta)."
    },
    {
        "id": "prod-29",
        "name": "Chanderi Silk Embroidered Suit",
        "category": "Women",
        "price": "₹1,999",
        "image": "/products/item_29.jpg",
        "description": "Chanderi silk weave suit with elegant threadwork.",
        "whatsappMessage": "Hi Narsingh Wholesaler, please send details for item_29 (Chanderi Silk Embroidered Suit)."
    }
]

code = f"export const products = {products};\n"

with open(r"a:\Narsing Website\src\data\products.js", "w", encoding="utf-8") as f:
    f.write(code)

print("Generated src/data/products.js with all 29 client store items!")
