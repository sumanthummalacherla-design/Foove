export type Dish = {
  id: number;
  name: string;
  rating: number;
  price: number;
  match: number;
  deliveryTime: string;
  restaurant: string;
  description: string;
  foodType: "Vegetarian" | "Non-Vegetarian" | "Eggetarian";
  cuisines: string[];
  spiceLevel: "Mild" | "Medium" | "Spicy";
  ingredients?: string[];
};

export const dishes: Dish[] = [
  { id: 1, name: "Chicken Biryani", rating: 4.5, price: 220, match: 92, deliveryTime: "25–30 min", restaurant: "Pista House", description: "Fragrant basmati rice layered with tender, spiced chicken. Slow-cooked with aromatic herbs and traditional biryani masala. Served with rich flavours in every bite.", foodType: "Non-Vegetarian", cuisines: ["North-Indian"], spiceLevel: "Spicy" },
  { id: 2, name: "Vanilla Ice Cream", rating: 4.7, price: 120, match: 90, deliveryTime: "12–20 min", restaurant: "Baskin Robin", description: "Creamy vanilla ice cream with a smooth, velvety texture. Made for a refreshing and comforting dessert experience. Perfect for enjoying after a meal or whenever a sweet craving strikes.", foodType: "Vegetarian", cuisines: ["American"], spiceLevel: "Mild" },
  { id: 3, name: "Pizza", rating: 4.9, price: 350, match: 87, deliveryTime: "25–35 min", restaurant: "Zio Pizzeria", description: "A freshly baked pizza with a golden crust and savoury tomato sauce. Topped with melted cheese and a delicious blend of seasonings. A satisfying choice for sharing or enjoying on your own.", foodType: "Vegetarian", cuisines: ["Italian"], spiceLevel: "Medium" },
  { id: 4, name: "Fried Chicken", rating: 4.3, price: 700, match: 98, deliveryTime: "30–45 min", restaurant: "KFC", description: "Crispy, golden-coated chicken with a juicy and tender centre. Seasoned with a savoury blend of spices for a bold flavour. A hearty option for anyone craving crunchy fried chicken.", foodType: "Non-Vegetarian", cuisines: ["American"], spiceLevel: "Medium" },
  { id: 5, name: "Masala Dosa", rating: 4.6, price: 160, match: 94, deliveryTime: "20–25 min", restaurant: "Saravana Bhavan", description: "Crisp rice and lentil crepe filled with gently spiced potato masala, served with coconut chutney and sambar.", foodType: "Vegetarian", cuisines: ["South-Indian"], spiceLevel: "Mild" },
  { id: 6, name: "Paneer Tikka", rating: 4.7, price: 260, match: 93, deliveryTime: "25–30 min", restaurant: "Punjab Grill", description: "Chunks of paneer marinated with yogurt and fragrant spices, chargrilled with peppers and onions.", foodType: "Vegetarian", cuisines: ["North-Indian"], spiceLevel: "Spicy" },
  { id: 7, name: "Chole Bhature", rating: 4.4, price: 190, match: 89, deliveryTime: "25–35 min", restaurant: "Delhi Darbar", description: "Slow-cooked chickpeas in a tangy masala, paired with fluffy, freshly fried bhature.", foodType: "Vegetarian", cuisines: ["North-Indian"], spiceLevel: "Medium" },
  { id: 8, name: "Veg Hakka Noodles", rating: 4.3, price: 210, match: 88, deliveryTime: "20–30 min", restaurant: "Wok Express", description: "Stir-fried noodles tossed with cabbage, carrots, peppers, and a savoury Indo-Chinese sauce.", foodType: "Vegetarian", cuisines: ["Chinese"], spiceLevel: "Medium" },
  { id: 9, name: "Chicken Manchurian", rating: 4.5, price: 280, match: 91, deliveryTime: "25–35 min", restaurant: "Wok Express", description: "Crispy chicken bites coated in a bold, tangy sauce with garlic, ginger, and spring onions.", foodType: "Non-Vegetarian", cuisines: ["Chinese"], spiceLevel: "Spicy" },
  { id: 10, name: "Kung Pao Chicken", rating: 4.6, price: 340, match: 90, deliveryTime: "30–40 min", restaurant: "Golden Wok", description: "Tender chicken stir-fried with peanuts, peppers, and a savoury chilli-garlic sauce.", foodType: "Non-Vegetarian", cuisines: ["Chinese"], spiceLevel: "Spicy" },
  { id: 11, name: "Veg Quesadilla", rating: 4.4, price: 240, match: 86, deliveryTime: "20–30 min", restaurant: "Taco Town", description: "Toasted flour tortilla folded around peppers, beans, corn, and melted cheese, served with salsa.", foodType: "Vegetarian", cuisines: ["Mexican"], spiceLevel: "Mild" },
  { id: 12, name: "Chicken Tacos", rating: 4.6, price: 290, match: 92, deliveryTime: "20–30 min", restaurant: "Taco Town", description: "Soft tortillas filled with seasoned chicken, crunchy vegetables, and a fresh lime salsa.", foodType: "Non-Vegetarian", cuisines: ["Mexican"], spiceLevel: "Medium" },
  { id: 13, name: "Bean Burrito Bowl", rating: 4.3, price: 270, match: 88, deliveryTime: "20–30 min", restaurant: "Casa Mexicana", description: "A filling bowl of rice, beans, corn, salsa, and fresh vegetables with a squeeze of lime.", foodType: "Vegetarian", cuisines: ["Mexican"], spiceLevel: "Medium" },
  { id: 14, name: "Margherita Pizza", rating: 4.8, price: 320, match: 95, deliveryTime: "25–35 min", restaurant: "Zio Pizzeria", description: "Thin-crust pizza topped with tomato sauce, mozzarella, basil, and a drizzle of olive oil.", foodType: "Vegetarian", cuisines: ["Italian"], spiceLevel: "Mild" },
  { id: 15, name: "Alfredo Pasta", rating: 4.5, price: 310, match: 90, deliveryTime: "25–35 min", restaurant: "Pasta Street", description: "Penne pasta coated in a creamy white sauce with herbs, mushrooms, and parmesan.", foodType: "Vegetarian", cuisines: ["Italian"], spiceLevel: "Mild" },
  { id: 16, name: "Classic Beef Lasagna", rating: 4.7, price: 390, match: 87, deliveryTime: "30–40 min", restaurant: "Pasta Street", description: "Layers of pasta, slow-cooked beef sauce, tomato, and cheese baked until golden.", foodType: "Non-Vegetarian", cuisines: ["Italian"], spiceLevel: "Medium" },
  { id: 17, name: "Classic Cheeseburger", rating: 4.5, price: 250, match: 89, deliveryTime: "20–30 min", restaurant: "Burger Barn", description: "A grilled beef patty with cheddar, lettuce, tomato, and house sauce in a toasted bun.", foodType: "Non-Vegetarian", cuisines: ["American"], spiceLevel: "Mild" },
  { id: 18, name: "BBQ Chicken Wings", rating: 4.6, price: 360, match: 91, deliveryTime: "25–35 min", restaurant: "Smokehouse Grill", description: "Juicy chicken wings coated in smoky barbecue glaze with a gentle chilli kick.", foodType: "Non-Vegetarian", cuisines: ["American"], spiceLevel: "Spicy" },
  { id: 19, name: "Egg Fried Rice", rating: 4.4, price: 230, match: 88, deliveryTime: "20–30 min", restaurant: "Golden Wok", description: "Wok-fried rice with scrambled egg, spring onions, carrots, and a light soy seasoning.", foodType: "Eggetarian", cuisines: ["Chinese"], spiceLevel: "Medium" },
  { id: 20, name: "Paneer Butter Masala", rating: 4.7, price: 300, match: 94, deliveryTime: "25–35 min", restaurant: "Punjab Grill", description: "Soft paneer simmered in a creamy tomato and butter gravy with a balanced blend of spices.", foodType: "Vegetarian", cuisines: ["North-Indian"], spiceLevel: "Medium" },
  { id: 21, name: "Butter Chicken", rating: 4.8, price: 340, match: 96, deliveryTime: "25–35 min", restaurant: "Spice Junction", description: "Tender chicken in a creamy tomato gravy with butter and warming spices.", foodType: "Non-Vegetarian", cuisines: ["North-Indian"], spiceLevel: "Medium" },
  { id: 22, name: "Mutton Dum Biryani", rating: 4.7, price: 390, match: 93, deliveryTime: "35–45 min", restaurant: "Deccan Dum House", description: "Aromatic basmati rice slow-cooked with tender mutton and traditional biryani spices.", foodType: "Non-Vegetarian", cuisines: ["North-Indian"], spiceLevel: "Spicy" },
  { id: 23, name: "Veg Manchurian", rating: 4.4, price: 240, match: 89, deliveryTime: "20–30 min", restaurant: "Dragon Bowl", description: "Crispy vegetable dumplings tossed in a savoury ginger, garlic, and soy sauce.", foodType: "Vegetarian", cuisines: ["Chinese"], spiceLevel: "Medium" },
  { id: 24, name: "Chicken Shawarma Wrap", rating: 4.6, price: 260, match: 91, deliveryTime: "20–30 min", restaurant: "Wrap & Roll", description: "Spiced grilled chicken wrapped with crisp vegetables and a cool garlic sauce.", foodType: "Non-Vegetarian", cuisines: ["American"], spiceLevel: "Mild" },
];
