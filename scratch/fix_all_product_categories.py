import json

products = [
    # WOMEN COLLECTION
    {
        "id": "prod-01",
        "name": "Hand-Embroidered Viscose Suit Set",
        "category": "Women",
        "price": "₹1,899",
        "image": "/products/item_01.jpg",
        "description": "Mustard yellow viscose suit with delicate traditional neckline embroidery and scalloped dupatta.",
        "whatsappMessage": "Hi Narsingh Wholesaler, I am interested in inquiring about item_01 (Hand-Embroidered Viscose Suit Set)."
    },
    {
        "id": "prod-03",
        "name": "Traditional Scalloped Silk Suit",
        "category": "Women",
        "price": "₹2,199",
        "image": "/products/item_03.jpg",
        "description": "Rich fabric with detailed neck zardosi embroidery and scalloped organza dupatta.",
        "whatsappMessage": "Hi Narsingh Wholesaler, please send price details for item_03 (Traditional Scalloped Silk Suit)."
    },
    {
        "id": "prod-05",
        "name": "Pastel Threadwork Designer Suit",
        "category": "Women",
        "price": "₹1,799",
        "image": "/products/item_05.jpg",
        "description": "Soft pastel shade suit with fine threadwork for festive retail & wholesale.",
        "whatsappMessage": "Hi Narsingh Wholesaler, please share details for item_05 (Pastel Threadwork Designer Suit)."
    },
    {
        "id": "prod-07",
        "name": "High-Waist Wide-Leg Denim Jeans",
        "category": "Women",
        "price": "₹1,299",
        "image": "/products/item_07.jpg",
        "description": "Light wash relaxed denim jeans with subtle embroidery.",
        "whatsappMessage": "Hi Narsingh Wholesaler, please send size details for item_07 (High-Waist Wide-Leg Denim Jeans)."
    },
    {
        "id": "prod-08",
        "name": "Muskan Printed Long Kurti Night Suit Set (Teal)",
        "category": "Women",
        "price": "₹1,499",
        "image": "/products/item_08.jpg",
        "description": "Muskan fashion printed long kurti and trousers lounge & night suit set in deep teal.",
        "whatsappMessage": "Hi Narsingh Wholesaler, I want to inquire about item_08 (Muskan Printed Long Kurti Night Suit Set Teal)."
    },
    {
        "id": "prod-09",
        "name": "Mandarin Collar Viscose Kurti",
        "category": "Women",
        "price": "₹1,199",
        "image": "/products/item_09.jpg",
        "description": "Everyday wear embroidered viscose kurti with mandarin collar.",
        "whatsappMessage": "Hi Narsingh Wholesaler, I want to order item_09 (Mandarin Collar Viscose Kurti)."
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
        "id": "prod-13",
        "name": "Muskan Printed Long Kurti Night Suit Set (Pink)",
        "category": "Women",
        "price": "₹1,499",
        "image": "/products/item_13.jpg",
        "description": "Muskan fashion printed long kurti and trousers lounge & night suit set in dusty pink.",
        "whatsappMessage": "Hi Narsingh Wholesaler, please share details for item_13 (Muskan Printed Long Kurti Night Suit Set Pink)."
    },
    {
        "id": "prod-14",
        "name": "Pure Silk Zardosi Suit Set",
        "category": "Women",
        "price": "₹2,299",
        "image": "/products/item_14.jpg",
        "description": "Pure silk blend suit with hand zardosi neckline embroidery.",
        "whatsappMessage": "Hi Narsingh Wholesaler, please send info for item_14 (Pure Silk Zardosi Suit Set)."
    },
    {
        "id": "prod-16",
        "name": "Printed Cotton Anarkali Set",
        "category": "Women",
        "price": "₹1,699",
        "image": "/products/item_16.jpg",
        "description": "Flare silhouette printed cotton anarkali with matching trousers.",
        "whatsappMessage": "Hi Narsingh Wholesaler, please share item_16 (Printed Cotton Anarkali Set)."
    },
    {
        "id": "prod-18",
        "name": "Jacquard Kashmiri Pattern Suit Set",
        "category": "Women",
        "price": "₹1,999",
        "image": "/products/item_18.jpg",
        "description": "Intricate jacquard woven Kashmiri paisley pattern suit set.",
        "whatsappMessage": "Hi Narsingh Wholesaler, please send colors for item_18 (Jacquard Kashmiri Pattern Suit Set)."
    },
    {
        "id": "prod-19",
        "name": "Heavy Threadwork Bridal Suit",
        "category": "Women",
        "price": "₹3,999",
        "image": "/products/item_19.jpg",
        "description": "Heavy wedding collection suit with intricate thread & sequin embellishments.",
        "whatsappMessage": "Hi Narsingh Wholesaler, I want details for item_19 (Heavy Threadwork Bridal Suit)."
    },
    {
        "id": "prod-21",
        "name": "Digital Floral Print Georgette Suit",
        "category": "Women",
        "price": "₹1,599",
        "image": "/products/item_21.jpg",
        "description": "Lightweight georgette suit with digital floral prints.",
        "whatsappMessage": "Hi Narsingh Wholesaler, please send colors for item_21 (Digital Floral Print Georgette Suit)."
    },
    {
        "id": "prod-24",
        "name": "Jaipuri Cotton Block Print Suit",
        "category": "Women",
        "price": "₹1,399",
        "image": "/products/item_24.jpg",
        "description": "Authentic cotton Jaipuri hand-block print suit with Kota dupatta.",
        "whatsappMessage": "Hi Narsingh Wholesaler, I want to inquire about item_24 (Jaipuri Cotton Block Print Suit)."
    },
    {
        "id": "prod-26",
        "name": "Designer Velvet Gold Zari Suit",
        "category": "Women",
        "price": "₹2,899",
        "image": "/products/item_26.jpg",
        "description": "Rich micro-velvet suit set with gold zari embroidery.",
        "whatsappMessage": "Hi Narsingh Wholesaler, please send info for item_26 (Designer Velvet Gold Zari Suit)."
    },
    {
        "id": "prod-28",
        "name": "Silk Tissue Scalloped Border Outfit",
        "category": "Women",
        "price": "₹2,199",
        "image": "/products/item_28.jpg",
        "description": "Metallic sheen silk tissue ethnic outfit with scalloped borders.",
        "whatsappMessage": "Hi Narsingh Wholesaler, please share colors for item_28 (Silk Tissue Scalloped Border Outfit)."
    },
    {
        "id": "prod-29",
        "name": "Chanderi Silk Threadwork Suit",
        "category": "Women",
        "price": "₹1,999",
        "image": "/products/item_29.jpg",
        "description": "Chanderi silk weave suit with elegant threadwork.",
        "whatsappMessage": "Hi Narsingh Wholesaler, please send details for item_29 (Chanderi Silk Threadwork Suit)."
    },

    # MEN COLLECTION
    {
        "id": "prod-02",
        "name": "Men's Contemporary Printed Cotton Shirt",
        "category": "Men",
        "price": "₹899",
        "image": "/products/item_02.jpg",
        "description": "Breathable 100% combed cotton casual shirt with contemporary print detailing.",
        "whatsappMessage": "Hi Narsingh Wholesaler, I would like details on item_02 (Men's Contemporary Printed Cotton Shirt)."
    },
    {
        "id": "prod-04",
        "name": "Graphic Heavyweight Streetwear Tee",
        "category": "Men",
        "price": "₹599",
        "image": "/products/item_04.jpg",
        "description": "240 GSM heavy cotton streetwear tee with relaxed drop shoulder fit.",
        "whatsappMessage": "Hi Narsingh Wholesaler, I am interested in item_04 (Graphic Heavyweight Streetwear Tee)."
    },
    {
        "id": "prod-10",
        "name": "Men's Minimalist Textured Weave Shirt",
        "category": "Men",
        "price": "₹949",
        "image": "/products/item_10.jpg",
        "description": "Minimalist textured weave shirt for casual & semi-formal wear.",
        "whatsappMessage": "Hi Narsingh Wholesaler, please share sizes for item_10 (Men's Minimalist Textured Weave Shirt)."
    },
    {
        "id": "prod-15",
        "name": "Men's Urban Multi-Pocket Cargo Trousers",
        "category": "Men",
        "price": "₹1,399",
        "image": "/products/item_15.jpg",
        "description": "Multi-pocket durable cotton twill cargo trousers.",
        "whatsappMessage": "Hi Narsingh Wholesaler, I am interested in item_15 (Men's Urban Cargo Trousers)."
    },
    {
        "id": "prod-20",
        "name": "Men's Stretch Cotton Chino Trousers",
        "category": "Men",
        "price": "₹1,199",
        "image": "/products/item_20.jpg",
        "description": "Stretch cotton chino trousers for smart casual wear.",
        "whatsappMessage": "Hi Narsingh Wholesaler, please send sizes for item_20 (Men's Stretch Cotton Chino Trousers)."
    },
    {
        "id": "prod-25",
        "name": "Men's Heavy Fleece Oversized Sweatshirt",
        "category": "Men",
        "price": "₹1,499",
        "image": "/products/item_25.jpg",
        "description": "Fleece-lined heavy cotton sweatshirt with chest graphic.",
        "whatsappMessage": "Hi Narsingh Wholesaler, please send wholesale rates for item_25 (Men's Heavy Fleece Sweatshirt)."
    },

    # KIDS COLLECTION
    {
        "id": "prod-06",
        "name": "Kids Cotton-Lined Festive Kurta Ensemble",
        "category": "Kids",
        "price": "₹999",
        "image": "/products/item_06.jpg",
        "description": "Soft cotton-lined festive kurta set designed for young boys & girls.",
        "whatsappMessage": "Hi Narsingh Wholesaler, I want to inquire about item_06 (Kids Festive Kurta Ensemble)."
    },
    {
        "id": "prod-12",
        "name": "Kids Comfortable Party Wear Set",
        "category": "Kids",
        "price": "₹899",
        "image": "/products/item_12.jpg",
        "description": "Comfortable & durable festive clothing for young kids.",
        "whatsappMessage": "Hi Narsingh Wholesaler, I want details on item_12 (Kids Party Wear Set)."
    },
    {
        "id": "prod-17",
        "name": "Boys Stretch Denim & Graphic Tee Pack",
        "category": "Kids",
        "price": "₹799",
        "image": "/products/item_17.jpg",
        "description": "Soft stretch denim and graphic cotton tee pack for boys.",
        "whatsappMessage": "Hi Narsingh Wholesaler, please send size sheet for item_17 (Boys Denim & Graphic Tee Pack)."
    },
    {
        "id": "prod-22",
        "name": "Girls Layered Satin & Net Frock",
        "category": "Kids",
        "price": "₹849",
        "image": "/products/item_22.jpg",
        "description": "Layered net & satin festive frock dress for young girls.",
        "whatsappMessage": "Hi Narsingh Wholesaler, I am interested in item_22 (Girls Layered Frock Dress)."
    },
    {
        "id": "prod-23",
        "name": "Kids Border Embroidered Outfit",
        "category": "Kids",
        "price": "₹699",
        "image": "/products/item_23.jpg",
        "description": "Soft cotton festive outfit with fine border embroidery.",
        "whatsappMessage": "Hi Narsingh Wholesaler, please send details for item_23 (Kids Border Embroidered Outfit)."
    },
    {
        "id": "prod-27",
        "name": "Kids Pure Cotton Traditional Kurta Pyjama",
        "category": "Kids",
        "price": "₹699",
        "image": "/products/item_27.jpg",
        "description": "Soft pure cotton traditional kurta pyjama set for boys.",
        "whatsappMessage": "Hi Narsingh Wholesaler, I want size options for item_27 (Kids Traditional Kurta Pyjama)."
    }
]

code = f"export const products = {json.dumps(products, indent=2)};\n"

with open(r"a:\Narsing Website\src\data\products.js", "w", encoding="utf-8") as f:
    f.write(code)

print("Updated src/data/products.js: item_13 (Dusty Pink Muskan Printed Long Kurti Night Suit) re-assigned to Women!")
