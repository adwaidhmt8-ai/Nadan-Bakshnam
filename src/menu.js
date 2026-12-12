export const categories = [
  ['All', 'Full menu'], ['Biriyani', 'Biriyani'], ['Mandi', 'Mandi'], ['Breads', 'Breads'],
  ['Non-veg curry', 'Non-veg curries'], ['Veg curry', 'Veg curries'],
  ['Fry', 'Chicken & fish fry'], ['Sides', 'Snacks & drinks'],
];

// name, regular price, description, kind, photo, optional offer price
const sections = {
  Biriyani: [
    ['Thalassery Chicken Biriyani', 229, 'Fragrant kaima rice layered with chicken, crisp onions and cashews.', 'Chicken', 'chicken', 189],
    ['Kozhikodan Chicken Biriyani', 219, 'Dum-cooked rice with spiced chicken, served with a side of raita.', 'Chicken', 'chicken'],
    ['Malabar Beef Biriyani', 249, 'Slow-cooked beef and kaima rice finished with fried onions.', 'Beef', 'beef', 219],
    ['Thalassery Mutton Biriyani', 299, 'Tender mutton, kaima rice and a spoonful of rich dum masala.', 'Mutton', 'beef'],
    ['Chemmeen Biriyani', 289, 'Prawns tossed in coastal masala and layered with fragrant rice.', 'Seafood', 'prawn', 249],
    ['Malabar Fish Biriyani', 269, 'Spiced fish, herbs and kaima rice.', 'Seafood', 'fish'],
    ['Mutta Biriyani', 159, 'Boiled eggs, onion masala and fragrant rice.', 'Egg', 'egg'],
    ['Kaima Vegetable Biriyani', 169, 'Seasonal vegetables, mint and warm spices in kaima rice.', 'Veg', ''],
    ['Chicken Fry Biriyani', 239, 'Crispy masala chicken over a generous portion of kaima rice.', 'Chicken', 'chicken'],
  ],
  Mandi: [
    ['Classic Chicken Mandi', 269, 'Slow-cooked chicken and long-grain rice with tomato chutney.', 'Chicken', 'mandi', 239],
    ['Al Faham Mandi', 289, 'Charcoal-style grilled chicken over long-grain mandi rice.', 'Chicken', 'mandi', 259],
    ['Peri Peri Mandi', 309, 'Grilled chicken with a spicy peri peri rub and mandi rice.', 'Chicken', 'mandi'],
    ['Honey Chilli Mandi', 309, 'Sweet heat, grilled chicken and fragrant mandi rice.', 'Chicken', 'mandi'],
    ['Beef Mandi', 329, 'Slow-cooked spiced beef with mandi rice.', 'Beef', 'beef'],
    ['Mutton Mandi', 359, 'Tender mutton over long-grain rice with tomato chutney.', 'Mutton', 'mandi'],
    ['Family Chicken Mandi', 899, 'A sharing platter with a whole chicken and mandi rice.', 'Chicken', 'mandi', 799],
  ],
  Breads: [
    ['Malabar Pathiri', 15, 'Soft rice flatbread. Price per piece.', 'Veg', 'breads'],
    ['Ney Pathiri', 25, 'Fried rice bread with coconut and cumin.', 'Veg', 'breads'],
    ['Kerala Porotta', 24, 'Flaky, layered flatbread. Price per piece.', 'Veg', 'breads'],
    ['Wheat Chapathi', 18, 'Soft whole-wheat flatbread. Price per piece.', 'Veg', 'breads'],
    ['Appam', 22, 'Lacy rice pancake with a soft centre.', 'Veg', 'breads'],
    ['Idiyappam', 22, 'Steamed rice noodles. Price per piece.', 'Veg', ''],
  ],
  'Non-veg curry': [
    ['Malabar Chicken Curry', 169, 'Chicken slow-cooked with coconut, shallots and curry leaves.', 'Chicken', 'curry', 149],
    ['Chicken Varutharacha Curry', 189, 'Chicken curry with roasted coconut and spices.', 'Chicken', 'curry'],
    ['Nadan Beef Curry', 199, 'Beef simmered with black pepper and roasted spices.', 'Beef', 'curry'],
    ['Mutton Curry', 249, 'Slow-cooked mutton in a deep onion-and-spice gravy.', 'Mutton', 'curry'],
    ['Malabar Fish Curry', 189, 'Fish in a tangy red curry with curry leaves.', 'Seafood', 'curry'],
    ['Chemmeen Curry', 229, 'Prawns in a spiced coconut gravy.', 'Seafood', 'curry'],
    ['Mutta Curry', 119, 'Boiled eggs in a spiced onion gravy.', 'Egg', 'curry'],
  ],
  'Veg curry': [
    ['Kadala Curry', 89, 'Black chickpeas in a roasted-coconut gravy.', 'Veg', ''],
    ['Vegetable Stew', 119, 'Mixed vegetables simmered gently in coconut milk.', 'Veg', ''],
    ['Green Peas Masala', 99, 'Green peas cooked in onion, tomato and ground spices.', 'Veg', ''],
    ['Cherupayar Curry', 89, 'Green gram with coconut and curry leaves.', 'Veg', ''],
    ['Avial', 109, 'Mixed vegetables tossed with coconut and curd.', 'Veg', ''],
  ],
  Fry: [
    ['Nadan Chicken Fry', 179, 'Spice-marinated chicken fried with curry leaves.', 'Chicken', '', 159],
    ['Chicken 65', 189, 'Crisp chicken bites with chilli and curry leaves.', 'Chicken', ''],
    ['Chicken Kondattam', 199, 'Fried chicken tossed with dried chilli and shallots.', 'Chicken', ''],
    ['Ayala Fry', 149, 'Pan-fried mackerel with chilli, turmeric and lime.', 'Seafood', 'fish'],
    ['Mathi Fry', 129, 'Crisp sardines with Kerala masala.', 'Seafood', 'fish'],
    ['Neymeen Tawa Fry', 249, 'Seer fish pan-fried with a spicy masala crust.', 'Seafood', 'fish', 219],
    ['Chemmeen Fry', 239, 'Prawns fried with spices, shallots and curry leaves.', 'Seafood', ''],
  ],
  Sides: [
    ['Chatti Pathiri', 79, 'Layered Malabar snack with a spiced chicken filling.', 'Chicken', ''],
    ['Unnakaya', 49, 'Fried ripe plantain with a sweet coconut filling.', 'Veg', ''],
    ['Malabar Sulaimani', 35, 'Light black tea with lemon and warm spices.', 'Veg', ''],
    ['Lime Soda', 49, 'Fresh lime topped with soda.', 'Veg', ''],
  ],
};

export const menu = Object.entries(sections).flatMap(([category, items]) =>
  items.map(([name, price, description, kind, photo, offer]) => ({
    id: name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
    name, price, description, kind, photo, offer, category,
  }))
);
