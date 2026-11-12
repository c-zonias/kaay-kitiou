/*
  ΜΕΝΟΥ / MENU
  ------------------------------------------------------------
  To change a dish or a price, edit only this file.
  Each item: { el: "Greek name", en: "English name", price: 4.10 }
  For per-kilo items add  perKg: true
  Prices are in euro.
*/

window.MENU = [
  {
    id: "appetizers",
    el: "Ορεκτικά",
    en: "Appetizers",
    items: [
      { el: "Φέτα με ελαιόλαδο και ρίγανη", en: "Feta with olive oil and oregano", price: 4.10 },
      { el: "Φέτα σαγανάκι", en: "Feta saganaki (fried feta)", price: 5.00 },
      { el: "Χαλλούμι σχάρας", en: "Grilled halloumi", price: 2.40 },
      { el: "Χαλλούμι σε πίτα", en: "Halloumi in pitta", price: 2.70 },
      { el: "Χαλλούμι φούρνου", en: "Oven-baked halloumi", price: 5.15 },
      { el: "Τυροκαυτερή", en: "Tyrokafteri (spicy cheese dip)", price: 1.75 },
      { el: "Ταραμάς", en: "Taramas (fish roe dip)", price: 0.90 },
      { el: "Ταχίνι", en: "Tahini", price: 0.95 },
      { el: "Τζατζίκι", en: "Tzatziki", price: 1.15 },
      { el: "Μελιτζανοσαλάτα", en: "Aubergine dip", price: 1.85 },
      { el: "Σκορδαλιά", en: "Skordalia (garlic dip)", price: 1.70 }
    ]
  },
  {
    id: "salads",
    el: "Σαλάτες",
    en: "Salads",
    items: [
      { el: "Κυπριακή σαλάτα", en: "Cypriot salad", price: 6.20 },
      { el: "Ατομική σαλάτα", en: "Individual salad", price: 3.10 },
      { el: "Χωριάτικη σαλάτα", en: "Greek salad", price: 5.00 },
      { el: "Σαλάτα ρόκα", en: "Rocket salad", price: 8.50 }
    ]
  },
  {
    id: "meats",
    el: "Κρεατικά",
    en: "Meats",
    items: [
      { el: "Χοιρινή πανσέτα", en: "Pork pancetta", price: 4.30 },
      { el: "Σουβλάκι χοιρινό", en: "Pork souvlaki", price: 3.40 },
      { el: "Χοιρινή μπριζόλα", en: "Pork chop", price: 4.70 },
      { el: "Σεφταλιά", en: "Sheftalia", price: 2.65 },
      { el: "Κοτόπουλο πανέ", en: "Breaded chicken", price: 6.45 },
      { el: "Στήθος κοτόπουλου σχάρας", en: "Grilled chicken breast", price: 6.45 },
      { el: "Σουβλάκι κοτόπουλο", en: "Chicken souvlaki", price: 5.70 },
      { el: "Λουκάνικο", en: "Sausage", price: 2.85 },
      { el: "Παστουρμάς", en: "Pastourma", price: 2.85 },
      { el: "Μπιφτέκι μοσχαρίσιο", en: "Beef burger patty", price: 3.35 },
      { el: "Μπιφτέκι λαχανικών", en: "Vegetable burger patty", price: 2.40 }
    ]
  },
  {
    id: "fish",
    el: "Ψαρικά",
    en: "Fish",
    items: [
      { el: "Γαρίδες σοτέ", en: "Sautéed shrimp", price: 11.25 },
      { el: "Γαρίδες τηγανητές", en: "Fried shrimp", price: 8.50 },
      { el: "Γόπα", en: "Bogue (gopa)", price: 6.10 },
      { el: "Καλαμάρι ροδέλες", en: "Calamari rings", price: 6.10 },
      { el: "Καλαμαράκια", en: "Baby calamari", price: 11.50 },
      { el: "Μαρίδα", en: "Picarel (marida)", price: 5.75 },
      { el: "Αθερίνα", en: "Sand smelt (atherina)", price: 5.90 },
      { el: "Χταπόδι σχάρας (1 κιλό)", en: "Grilled octopus (1 kilo)", price: 19.65 },
      { el: "Μπαρμπούνι", en: "Red mullet", price: 11.80 },
      { el: "Σολομός σοτέ", en: "Sautéed salmon", price: 9.75 },
      { el: "Σολομός φούρνου", en: "Oven-baked salmon", price: 9.75 },
      { el: "Λαβράκι φούρνου", en: "Oven-baked sea bass", price: 8.00 },
      { el: "Τσιπούρα φούρνου", en: "Oven-baked sea bream", price: 7.25 }
    ]
  },
  {
    id: "freshfish",
    el: "Φρέσκα ψάρια",
    en: "Fresh fish",
    noteEl: "Τιμή ανά κιλό. Παραγγελία 48 ώρες νωρίτερα.",
    noteEn: "Price per kilo. Order 48 hours in advance.",
    items: [
      { el: "Άσπρος βλάχος", en: "White grouper (aspro vlachos)", price: 38.20, perKg: true },
      { el: "Ροφός", en: "Grouper (rofos)", price: 36.00, perKg: true },
      { el: "Φαγκρί", en: "Red porgy (fagri)", price: 31.55, perKg: true },
      { el: "Τόνος", en: "Tuna", price: 9.30, perKg: true },
      { el: "Μύδια στον ατμό", en: "Steamed mussels", price: 17.70, perKg: true },
      { el: "Καλαμάρι ολόκληρο", en: "Whole calamari", price: 26.40, perKg: true }
    ]
  },
  {
    id: "sides",
    el: "Συνοδευτικά",
    en: "Sides",
    noteEl: "Τα συνοδευτικά χρεώνονται ξεχωριστά από τα κρεατικά και τα ψαρικά.",
    noteEn: "Sides are charged separately from meat and fish dishes.",
    items: [
      { el: "Πατάτες τηγανητές", en: "French fries", price: 1.85 },
      { el: "Πατάτα φούρνου", en: "Jacket potato", price: 1.50 },
      { el: "Ρύζι", en: "Rice", price: 2.80 },
      { el: "Καρότα", en: "Carrots", price: 1.50 },
      { el: "Μπρόκολο", en: "Broccoli", price: 1.85 },
      { el: "Φασολάκια στον ατμό", en: "Steamed green beans", price: 1.60 },
      { el: "Λαχανικά σχάρας", en: "Grilled vegetables", price: 4.45 },
      { el: "Κυπριακή πίτα", en: "Cypriot pitta", price: 0.45 }
    ]
  },
  {
    id: "kids",
    el: "Παιδικό μενού",
    en: "Kids' menu",
    items: [
      { el: "Πίτσα σπέσιαλ", en: "Pizza special", price: 6.45 },
      { el: "Κοτομπουκιές", en: "Chicken nuggets", price: 3.10 },
      { el: "Μπιφτέκι μοσχαρίσιο", en: "Beef burger patty", price: 2.10 }
    ]
  },
  {
    id: "desserts",
    el: "Γλυκά",
    en: "Desserts",
    items: [
      { el: "Μπακλαβάς", en: "Baklava", price: 1.60 },
      { el: "Κανταΐφι", en: "Kataifi", price: 1.60 },
      { el: "Γαλακτομπούρεκο", en: "Galaktoboureko (custard pie)", price: 1.60 },
      { el: "Γλυκό του κουταλιού", en: "Spoon sweet (fruit preserve)", price: 2.30 }
    ]
  }
];
