export const CATEGORIES = ['For You', 'Clothes', 'Accessories', 'Shoes'];

export const SIZES_BY_CATEGORY = {
  Clothes: ['XS', 'S', 'M', 'L', 'XL'],
  Accessories: ['One Size', 'S', 'M', 'L'],
  Shoes: ['UK 5', 'UK 6', 'UK 7', 'UK 8', 'UK 9', 'UK 10'],
};

export const SIZES = [
  'XS', 'S', 'M', 'L', 'XL',
  'One Size',
  'UK 5', 'UK 6', 'UK 7', 'UK 8', 'UK 9', 'UK 10',
];

export const CONDITIONS = ['Like New', 'Good', 'Used'];

const SELLERS = [
  {
    id: 's1',
    name: 'Clara Vance',
    rating: 4.9,
    sales: 34,
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
  },
  {
    id: 's2',
    name: 'Elena Rostova',
    rating: 4.8,
    sales: 21,
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80',
  },
  {
    id: 's3',
    name: 'Julian Mercer',
    rating: 4.7,
    sales: 18,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
  },
  {
    id: 's4',
    name: 'Margot Lin',
    rating: 5.0,
    sales: 42,
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=80',
  },
];

// 6 subcategories x 5 unique products = 30 unique Clothes
const CLOTHES_RAW = [
  // Coats (5)
  ['Tailored Wool Trench Coat', 'Massimo Dutti', 'Coats', 'M', 'Like New', 145, 320, 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=800&q=80'],
  ['Belted Camel Overcoat', 'Max Mara', 'Coats', 'L', 'Like New', 340, 890, 'https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&w=800&q=80'],
  ['Double-Breasted Pea Coat', 'Theory', 'Coats', 'M', 'Good', 165, 425, 'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?auto=format&fit=crop&w=800&q=80'],
  ['Pleated Midi Trench', 'Burberry', 'Coats', 'S', 'Like New', 490, 1450, 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=800&q=80'],
  ['Cashmere Wrap Coat', 'Toteme', 'Coats', 'M', 'Like New', 310, 780, 'https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&w=800&q=80'],
  // Knitwear (5)
  ['Ribbed Cashmere Crewneck', 'Vince', 'Knitwear', 'S', 'Like New', 110, 295, 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=800&q=80'],
  ['Merino Wool Cardigan', 'A.P.C.', 'Knitwear', 'M', 'Good', 88, 220, 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=800&q=80'],
  ['Cable Knit Pullover', 'Ralph Lauren', 'Knitwear', 'L', 'Used', 58, 165, 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=800&q=80'],
  ['Alpaca Blend Sweater', 'Sézane', 'Knitwear', 'S', 'Like New', 98, 185, 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=800&q=80'],
  ['Fine Knit Turtleneck', 'Uniqlo U', 'Knitwear', 'M', 'Good', 28, 60, 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=800&q=80'],
  // Trousers (5)
  ['Pleated Linen Trousers', 'COS', 'Trousers', 'L', 'Good', 62, 135, 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=800&q=80'],
  ['Relaxed Chino Trousers', 'Arket', 'Trousers', 'M', 'Good', 48, 110, 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=800&q=80'],
  ['High-Rise Straight Jeans', 'Levi\'s', 'Trousers', 'M', 'Good', 52, 118, 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=800&q=80'],
  ['Tailored Wool Trousers', 'Acne Studios', 'Trousers', 'S', 'Like New', 115, 310, 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=800&q=80'],
  ['Wide-Leg Wool Culottes', 'Toteme', 'Trousers', 'M', 'Good', 110, 290, 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=800&q=80'],
  // Shirts (5)
  ['Oversized Cotton Poplin Shirt', 'Toteme', 'Shirts', 'S', 'Like New', 95, 240, 'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=800&q=80'],
  ['Linen Button-Down Shirt', 'Sézane', 'Shirts', 'XS', 'Like New', 75, 145, 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=800&q=80'],
  ['Silk Satin Blouse', 'Equipment', 'Shirts', 'S', 'Like New', 85, 230, 'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=800&q=80'],
  ['Cropped Denim Shirt', 'Frame', 'Shirts', 'M', 'Good', 72, 195, 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=800&q=80'],
  ['Fine Merino Polo', 'John Smedley', 'Shirts', 'L', 'Like New', 92, 240, 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=800&q=80'],
  // Dresses (5)
  ['Silk Slip Midi Dress', 'Reformation', 'Dresses', 'S', 'Like New', 120, 278, 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=800&q=80'],
  ['Ribbed Knit Midi Dress', 'Nanushka', 'Dresses', 'M', 'Like New', 140, 360, 'https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?auto=format&fit=crop&w=800&q=80'],
  ['Poplin Wrap Skirt', 'Ganni', 'Dresses', 'S', 'Like New', 78, 195, 'https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?auto=format&fit=crop&w=800&q=80'],
  ['Pleated Midi Skirt', 'COS', 'Dresses', 'S', 'Like New', 68, 150, 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=800&q=80'],
  ['Linen Column Dress', 'Vince', 'Dresses', 'M', 'Good', 115, 290, 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=800&q=80'],
  // Jackets (5)
  ['Structured Denim Jacket', 'Agolde', 'Jackets', 'M', 'Good', 105, 260, 'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=800&q=80'],
  ['Cropped Tweed Jacket', 'Sandro', 'Jackets', 'S', 'Like New', 180, 440, 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=800&q=80'],
  ['Suede Biker Jacket', 'AllSaints', 'Jackets', 'M', 'Used', 190, 520, 'https://images.unsplash.com/photo-1521223890158-f9f7c3d5d504?auto=format&fit=crop&w=800&q=80'],
  ['Quilted Liner Jacket', 'Barbour', 'Jackets', 'L', 'Good', 105, 260, 'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=800&q=80'],
  ['Wool Blend Overshirt', 'Officine Generale', 'Jackets', 'XL', 'Like New', 140, 340, 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=800&q=80'],
];

// 6 subcategories x 5 unique products = 30 unique Accessories
const ACCESSORIES_RAW = [
  // Bags (5)
  ['Structured Leather Crossbody', 'Polene', 'Bags', 'One Size', 'Like New', 240, 460, 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=800&q=80'],
  ['Minimalist Leather Tote', 'Cuyana', 'Bags', 'One Size', 'Good', 135, 295, 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=800&q=80'],
  ['Suede Bucket Bag', 'Mansur Gavriel', 'Bags', 'One Size', 'Good', 210, 495, 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=80'],
  ['Quilted Leather Clutch', 'Bottega Veneta', 'Bags', 'One Size', 'Good', 480, 1150, 'https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?auto=format&fit=crop&w=800&q=80'],
  ['Mini Top-Handle Bag', 'Jacquemus', 'Bags', 'One Size', 'Like New', 320, 680, 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=800&q=80'],
  // Scarves (5)
  ['Silk Twill Neck Scarf', 'Toteme', 'Scarves', 'One Size', 'Like New', 78, 190, 'https://images.unsplash.com/photo-1601924994987-69e26d50dc26?auto=format&fit=crop&w=800&q=80'],
  ['Cashmere Fringe Scarf', 'Acne Studios', 'Scarves', 'One Size', 'Like New', 145, 280, 'https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?auto=format&fit=crop&w=800&q=80'],
  ['Cashmere Travel Wrap', 'White + Warren', 'Scarves', 'One Size', 'Like New', 135, 315, 'https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?auto=format&fit=crop&w=800&q=80'],
  ['Square Silk Scarf', 'Hermès', 'Scarves', 'One Size', 'Like New', 260, 510, 'https://images.unsplash.com/photo-1601924994987-69e26d50dc26?auto=format&fit=crop&w=800&q=80'],
  ['Silk Pocket Square', 'Drake\'s', 'Scarves', 'One Size', 'Like New', 42, 95, 'https://images.unsplash.com/photo-1601924994987-69e26d50dc26?auto=format&fit=crop&w=800&q=80'],
  // Sunglasses (5)
  ['Acetate Cat-Eye Sunglasses', 'Celine', 'Sunglasses', 'One Size', 'Like New', 195, 420, 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=800&q=80'],
  ['Tortoiseshell Round Frames', 'Oliver Peoples', 'Sunglasses', 'One Size', 'Like New', 185, 390, 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=800&q=80'],
  ['Tortoise Acetate Frames', 'Garrett Leight', 'Sunglasses', 'One Size', 'Like New', 165, 340, 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=800&q=80'],
  ['Amber Aviator Sunglasses', 'Ray-Ban', 'Sunglasses', 'One Size', 'Good', 88, 175, 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=800&q=80'],
  ['Oval Slim Sunglasses', 'Le Specs', 'Sunglasses', 'One Size', 'Like New', 45, 89, 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=800&q=80'],
  // Jewelry (5)
  ['Brushed Gold Hoop Earrings', 'Mejuri', 'Jewelry', 'One Size', 'Like New', 65, 130, 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=80'],
  ['Pearl Drop Pendant', 'Sophie Buhai', 'Jewelry', 'One Size', 'Like New', 155, 340, 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80'],
  ['Slim Gold Cuff Bracelet', 'Monica Vinader', 'Jewelry', 'One Size', 'Like New', 88, 195, 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=800&q=80'],
  ['Sterling Silver Signet Ring', 'Tom Wood', 'Jewelry', 'One Size', 'Good', 145, 320, 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=80'],
  ['Gold Vermeil Chain', 'Missoma', 'Jewelry', 'One Size', 'Like New', 78, 165, 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80'],
  // Belts (5)
  ['Woven Leather Belt', 'Anderson\'s', 'Belts', 'M', 'Good', 72, 165, 'https://images.unsplash.com/photo-1624222247344-550fb60583dc?auto=format&fit=crop&w=800&q=80'],
  ['Saddle Leather Belt', 'Isabel Marant', 'Belts', 'M', 'Good', 85, 210, 'https://images.unsplash.com/photo-1624222247344-550fb60583dc?auto=format&fit=crop&w=800&q=80'],
  ['Minimalist Buckle Belt', 'A.P.C.', 'Belts', 'S', 'Like New', 78, 180, 'https://images.unsplash.com/photo-1624222247344-550fb60583dc?auto=format&fit=crop&w=800&q=80'],
  ['Espresso Calfskin Belt', 'Sézane', 'Belts', 'L', 'Like New', 65, 130, 'https://images.unsplash.com/photo-1624222247344-550fb60583dc?auto=format&fit=crop&w=800&q=80'],
  ['Braided Suede Belt', 'Ralph Lauren', 'Belts', 'M', 'Used', 48, 125, 'https://images.unsplash.com/photo-1624222247344-550fb60583dc?auto=format&fit=crop&w=800&q=80'],
  // Hats (5)
  ['Wool Felt Fedora', 'Janessa Leone', 'Hats', 'M', 'Like New', 95, 215, 'https://images.unsplash.com/photo-1514327605112-b887c0e61c0a?auto=format&fit=crop&w=800&q=80'],
  ['Ribbed Cashmere Beanie', 'Johnstons of Elgin', 'Hats', 'One Size', 'Like New', 58, 125, 'https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?auto=format&fit=crop&w=800&q=80'],
  ['Classic Wool Beret', 'Kangol', 'Hats', 'M', 'Like New', 34, 68, 'https://images.unsplash.com/photo-1514327605112-b887c0e61c0a?auto=format&fit=crop&w=800&q=80'],
  ['Twill Baseball Cap', 'Sporty & Rich', 'Hats', 'One Size', 'Good', 32, 65, 'https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?auto=format&fit=crop&w=800&q=80'],
  ['Woven Raffia Sun Hat', 'Lack of Color', 'Hats', 'S', 'Like New', 62, 135, 'https://images.unsplash.com/photo-1514327605112-b887c0e61c0a?auto=format&fit=crop&w=800&q=80'],
];

// 6 subcategories x 5 unique products = 30 unique Shoes
const SHOES_RAW = [
  // Loafers (5)
  ['Suede Penny Loafers', 'Tod\'s', 'Loafers', 'UK 7', 'Good', 175, 540, 'https://images.unsplash.com/photo-1533867617858-e7b97e060509?auto=format&fit=crop&w=800&q=80'],
  ['Classic Penny Loafers', 'G.H. Bass', 'Loafers', 'UK 8', 'Good', 78, 175, 'https://images.unsplash.com/photo-1533867617858-e7b97e060509?auto=format&fit=crop&w=800&q=80'],
  ['Chunky Derby Shoes', 'Prada', 'Loafers', 'UK 8', 'Good', 340, 850, 'https://images.unsplash.com/photo-1533867617858-e7b97e060509?auto=format&fit=crop&w=800&q=80'],
  ['Brogue Oxford Shoes', 'Church\'s', 'Loafers', 'UK 9', 'Good', 260, 680, 'https://images.unsplash.com/photo-1533867617858-e7b97e060509?auto=format&fit=crop&w=800&q=80'],
  ['Suede Driving Moccasins', 'Tod\'s', 'Loafers', 'UK 9', 'Good', 165, 495, 'https://images.unsplash.com/photo-1533867617858-e7b97e060509?auto=format&fit=crop&w=800&q=80'],
  // Boots (5)
  ['Leather Chelsea Boots', 'A.P.C.', 'Boots', 'UK 9', 'Used', 130, 410, 'https://images.unsplash.com/photo-1638247025967-b4e38f787b76?auto=format&fit=crop&w=800&q=80'],
  ['Suede Desert Boots', 'Clarks Originals', 'Boots', 'UK 9', 'Good', 75, 160, 'https://images.unsplash.com/photo-1520639888713-7851133b1ed0?auto=format&fit=crop&w=800&q=80'],
  ['Block Heel Ankle Boots', 'Dear Frances', 'Boots', 'UK 6', 'Like New', 220, 520, 'https://images.unsplash.com/photo-1520639888713-7851133b1ed0?auto=format&fit=crop&w=800&q=80'],
  ['Knee-High Riding Boots', 'Frye', 'Boots', 'UK 7', 'Used', 165, 430, 'https://images.unsplash.com/photo-1638247025967-b4e38f787b76?auto=format&fit=crop&w=800&q=80'],
  ['Waxed Suede Boots', 'Blundstone', 'Boots', 'UK 9', 'Used', 95, 215, 'https://images.unsplash.com/photo-1520639888713-7851133b1ed0?auto=format&fit=crop&w=800&q=80'],
  // Sneakers (5)
  ['Minimalist Leather Sneakers', 'Common Projects', 'Sneakers', 'UK 10', 'Good', 185, 445, 'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=800&q=80'],
  ['Canvas Low-Top Trainers', 'Veja', 'Sneakers', 'UK 7', 'Good', 65, 150, 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=800&q=80'],
  ['Running Suede Sneakers', 'New Balance', 'Sneakers', 'UK 10', 'Like New', 85, 175, 'https://images.unsplash.com/photo-1539185441755-769473a23570?auto=format&fit=crop&w=800&q=80'],
  ['High-Top Court Sneakers', 'Autry', 'Sneakers', 'UK 9', 'Like New', 115, 225, 'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=800&q=80'],
  ['Low-Profile Gum Sneakers', 'Adidas', 'Sneakers', 'UK 10', 'Good', 62, 120, 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=800&q=80'],
  // Heels (5)
  ['Pointed Toe Slingbacks', 'By Far', 'Heels', 'UK 6', 'Like New', 160, 380, 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=800&q=80'],
  ['Kitten Heel Pumps', 'Jimmy Choo', 'Heels', 'UK 5', 'Like New', 290, 695, 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=800&q=80'],
  ['Sculpted Heel Pumps', 'Amina Muaddi', 'Heels', 'UK 6', 'Like New', 420, 980, 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=800&q=80'],
  ['Strappy Heeled Mules', 'Cult Gaia', 'Heels', 'UK 6', 'Like New', 145, 340, 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=800&q=80'],
  ['Patent Mary Janes', 'Carel', 'Heels', 'UK 5', 'Like New', 230, 520, 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=800&q=80'],
  // Sandals (5)
  ['Strappy Leather Sandals', 'Ancient Greek', 'Sandals', 'UK 5', 'Like New', 92, 210, 'https://images.unsplash.com/photo-1562273138-f46be4ebdf33?auto=format&fit=crop&w=800&q=80'],
  ['Espadrille Wedge Sandals', 'Castaner', 'Sandals', 'UK 6', 'Like New', 70, 155, 'https://images.unsplash.com/photo-1562273138-f46be4ebdf33?auto=format&fit=crop&w=800&q=80'],
  ['Leather Fisherman Sandals', 'Hereu', 'Sandals', 'UK 7', 'Like New', 175, 410, 'https://images.unsplash.com/photo-1562273138-f46be4ebdf33?auto=format&fit=crop&w=800&q=80'],
  ['Woven Leather Slides', 'St. Agni', 'Sandals', 'UK 7', 'Good', 110, 265, 'https://images.unsplash.com/photo-1562273138-f46be4ebdf33?auto=format&fit=crop&w=800&q=80'],
  ['Shearling Lined Clogs', 'Birkenstock', 'Sandals', 'UK 8', 'Good', 88, 170, 'https://images.unsplash.com/photo-1562273138-f46be4ebdf33?auto=format&fit=crop&w=800&q=80'],
  // Flats (5)
  ['Ballet Flats in Cream', 'Repetto', 'Flats', 'UK 6', 'Like New', 140, 320, 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=800&q=80'],
  ['Satin Ballet Flats', 'Miu Miu', 'Flats', 'UK 5', 'Like New', 340, 790, 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=800&q=80'],
  ['Leather Espadrilles', 'Soludos', 'Flats', 'UK 7', 'Like New', 48, 95, 'https://images.unsplash.com/photo-1562273138-f46be4ebdf33?auto=format&fit=crop&w=800&q=80'],
  ['Nubuck Boat Shoes', 'Timberland', 'Flats', 'UK 10', 'Good', 68, 145, 'https://images.unsplash.com/photo-1533867617858-e7b97e060509?auto=format&fit=crop&w=800&q=80'],
  ['Minimalist Slip-On Flats', 'Vans', 'Flats', 'UK 9', 'Used', 35, 70, 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=800&q=80'],
];

const SECTIONS = ['picked', 'recent', 'recommended'];

function buildProducts(rawList, category, prefix) {
  return rawList.map(([name, brand, subcategory, size, condition, sellingPrice, originalPrice, img], idx) => ({
    id: `${prefix}${idx + 1}`,
    name,
    brand,
    category,
    subcategory,
    size,
    condition,
    sellingPrice,
    originalPrice,
    description: `${name} by ${brand} (${subcategory}). Carefully inspected, authenticated, and ready for its next chapter.`,
    images: [img],
    seller: SELLERS[idx % SELLERS.length],
    section: SECTIONS[idx % SECTIONS.length],
  }));
}

export const INITIAL_PRODUCTS = [
  ...buildProducts(CLOTHES_RAW, 'Clothes', 'c'),
  ...buildProducts(ACCESSORIES_RAW, 'Accessories', 'a'),
  ...buildProducts(SHOES_RAW, 'Shoes', 'sh'),
];

export const INITIAL_CONVERSATIONS = [
  {
    id: 'c1',
    seller: SELLERS[0],
    productId: 'c1',
    messages: [
      {
        id: 'm1',
        sender: 'seller',
        text: 'Hello! Let me know if you have any questions about the trench coat measurements.',
        time: '10:15 AM',
      },
      {
        id: 'm2',
        sender: 'me',
        text: 'Hi Clara, is the wool blend lined inside?',
        time: '10:18 AM',
      },
      {
        id: 'm3',
        sender: 'seller',
        text: 'Yes, it has a full cupro lining so it drapes very smoothly over knitwear.',
        time: '10:20 AM',
      },
      {
        id: 'm4',
        sender: 'seller',
        type: 'offer',
        amount: 130,
        status: 'pending',
        text: 'Seller sent an offer',
        time: '10:22 AM',
      },
    ],
  },
  {
    id: 'c2',
    seller: SELLERS[1],
    productId: 'a1',
    messages: [
      {
        id: 'm21',
        sender: 'me',
        text: 'Hi Elena, does the Polene bag come with the original box?',
        time: 'Yesterday',
      },
      {
        id: 'm22',
        sender: 'seller',
        text: 'It comes with the dust bag, though I no longer have the outer box.',
        time: 'Yesterday',
      },
    ],
  },
];

export const INITIAL_ORDERS = [
  {
    id: 'RW-84920',
    productId: 'c6',
    productName: 'Ribbed Cashmere Crewneck',
    brand: 'Vince',
    size: 'S',
    price: 110,
    image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=800&q=80',
    paymentStatus: 'Paid',
    currentStep: 2,
    estimatedDelivery: 'Dec 30, 2026',
    address: '214 Mercer Street, Apt 4B, New York, NY 10012',
  },
];
