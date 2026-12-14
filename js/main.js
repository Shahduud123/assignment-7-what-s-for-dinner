var recipesList = [
  {
    name: "Chicken Alfredo Pasta",
    image: "assets/images/Chicken Alfredo Pasta.jfif",
    category: "Italian",
    difficulty: "Easy",
    description: "Creamy pasta with tender chicken and parmesan cheese.",
    rating: 4.8,
    reviews: 245,
    prepTime: 15,
    cookTime: 25,
    servings: 2,

    ingredients: [
      "200g fettuccine pasta",
      "200g chicken breast",
      "1 cup heavy cream",
      "2 tablespoons butter",
      "2 cloves garlic",
      "1/2 cup parmesan cheese",
      "Salt and black pepper",
    ],

    instructions: [
      "Boil the pasta in salted water until tender.",
      "Cut the chicken into small pieces.",
      "Heat butter in a pan and cook the chicken.",
      "Add minced garlic and cook for one minute.",
      "Pour in the heavy cream and stir well.",
      "Add parmesan cheese, salt, and pepper.",
      "Add the cooked pasta and mix everything together.",
      "Serve hot with extra parmesan cheese.",
    ],

    nutrition: {
      calories: 520,
      protein: "32g",
      carbohydrates: "48g",
      fat: "22g",
      fiber: "3g",
      sodium: "680mg",
    },

    tips: [
      "Use freshly grated parmesan for better flavor.",
      "Do not overcook the chicken.",
      "Save some pasta water to adjust the sauce consistency.",
    ],
  },

  {
    name: "Classic Beef Burger",
    image: "assets/images/Classic Beef Burger.jfif",
    category: "American",
    difficulty: "Easy",
    description: "Juicy homemade beef burger with fresh vegetables and cheese.",
    rating: 4.7,
    reviews: 310,
    prepTime: 15,
    cookTime: 15,
    servings: 2,

    ingredients: [
      "300g ground beef",
      "2 burger buns",
      "2 slices cheddar cheese",
      "1 tomato",
      "Lettuce leaves",
      "1 onion",
      "2 tablespoons mayonnaise",
      "Salt and black pepper",
    ],

    instructions: [
      "Season the ground beef with salt and pepper.",
      "Divide the beef into two equal patties.",
      "Heat a pan and cook the patties on both sides.",
      "Add cheddar cheese until it melts.",
      "Toast the burger buns lightly.",
      "Spread mayonnaise on the buns.",
      "Add lettuce, tomato, onion, and beef patties.",
      "Serve immediately.",
    ],

    nutrition: {
      calories: 650,
      protein: "35g",
      carbohydrates: "42g",
      fat: "36g",
      fiber: "3g",
      sodium: "820mg",
    },

    tips: [
      "Choose fresh ground beef for a juicy burger.",
      "Avoid pressing the burger while cooking.",
      "Toast the buns for extra crunch.",
    ],
  },

  {
    name: "Fresh Garden Salad",
    image: "assets/images/Fresh Garden Salad.jfif",
    category: "Healthy",
    difficulty: "Easy",
    description:
      "A refreshing salad with fresh vegetables and a light dressing.",
    rating: 4.6,
    reviews: 180,
    prepTime: 10,
    cookTime: 0,
    servings: 2,

    ingredients: [
      "1 cucumber",
      "2 tomatoes",
      "1 lettuce",
      "1 carrot",
      "1/2 red onion",
      "2 tablespoons olive oil",
      "1 tablespoon lemon juice",
      "Salt and black pepper",
    ],

    instructions: [
      "Wash all vegetables thoroughly.",
      "Cut the cucumber and tomatoes into small pieces.",
      "Chop the lettuce and onion.",
      "Grate the carrot.",
      "Mix all vegetables in a large bowl.",
      "Combine olive oil, lemon juice, salt, and pepper.",
      "Pour the dressing over the salad.",
      "Toss gently and serve fresh.",
    ],

    nutrition: {
      calories: 180,
      protein: "4g",
      carbohydrates: "18g",
      fat: "11g",
      fiber: "5g",
      sodium: "250mg",
    },

    tips: [
      "Use fresh seasonal vegetables.",
      "Add the dressing just before serving.",
      "Chill the salad for a few minutes before serving.",
    ],
  },

  {
    name: "Margherita Pizza",
    image: "assets/images/Grilled Chicken Bowl.jfif",
    category: "Italian",
    difficulty: "Intermediate",
    description:
      "Classic Italian pizza topped with tomato sauce, mozzarella, and basil.",
    rating: 4.9,
    reviews: 420,
    prepTime: 20,
    cookTime: 20,
    servings: 2,

    ingredients: [
      "1 pizza dough",
      "1/2 cup tomato sauce",
      "150g mozzarella cheese",
      "Fresh basil leaves",
      "1 tablespoon olive oil",
      "1/2 teaspoon oregano",
      "Salt and black pepper",
    ],

    instructions: [
      "Preheat the oven to 220°C.",
      "Roll out the pizza dough.",
      "Spread tomato sauce over the dough.",
      "Add mozzarella cheese evenly.",
      "Sprinkle oregano, salt, and pepper.",
      "Bake for 15 to 20 minutes.",
      "Add fresh basil leaves.",
      "Drizzle with olive oil and serve.",
    ],

    nutrition: {
      calories: 480,
      protein: "21g",
      carbohydrates: "55g",
      fat: "19g",
      fiber: "3g",
      sodium: "720mg",
    },

    tips: [
      "Preheat the oven before baking.",
      "Do not add too much tomato sauce.",
      "Use fresh mozzarella for the best result.",
    ],
  },

  {
    name: "Grilled Chicken Bowl",
    image: "assets/images/Margherita Pizza.jfif",
    category: "Healthy",
    difficulty: "Easy",
    description:
      "A balanced bowl with grilled chicken, rice, and fresh vegetables.",
    rating: 4.8,
    reviews: 275,
    prepTime: 15,
    cookTime: 25,
    servings: 2,

    ingredients: [
      "250g chicken breast",
      "1 cup cooked rice",
      "1 cucumber",
      "1 tomato",
      "1/2 avocado",
      "1 tablespoon olive oil",
      "1 teaspoon paprika",
      "Salt and black pepper",
    ],

    instructions: [
      "Season the chicken with paprika, salt, and pepper.",
      "Heat olive oil in a grill pan.",
      "Cook the chicken until fully done.",
      "Prepare the rice according to the package instructions.",
      "Cut the cucumber, tomato, and avocado.",
      "Slice the grilled chicken.",
      "Arrange rice, chicken, and vegetables in a bowl.",
      "Serve immediately.",
    ],

    nutrition: {
      calories: 430,
      protein: "38g",
      carbohydrates: "40g",
      fat: "13g",
      fiber: "6g",
      sodium: "390mg",
    },

    tips: [
      "Let the chicken rest before slicing.",
      "Use brown rice for extra fiber.",
      "Add lemon juice for a fresh flavor.",
    ],
  },

  {
    name: "Pancakes with Berries",
    image: "assets/images/Pancakes with Berries.jfif",
    category: "Breakfast",
    difficulty: "Easy",
    description:
      "Fluffy homemade pancakes served with fresh berries and honey.",
    rating: 4.9,
    reviews: 350,
    prepTime: 10,
    cookTime: 15,
    servings: 2,

    ingredients: [
      "1 cup all-purpose flour",
      "1 tablespoon sugar",
      "1 teaspoon baking powder",
      "1 egg",
      "3/4 cup milk",
      "2 tablespoons melted butter",
      "1/2 cup fresh berries",
      "2 tablespoons honey",
    ],

    instructions: [
      "Mix flour, sugar, and baking powder in a bowl.",
      "Add the egg, milk, and melted butter.",
      "Whisk until the batter is smooth.",
      "Heat a non-stick pan over medium heat.",
      "Pour a small amount of batter into the pan.",
      "Cook until bubbles appear, then flip.",
      "Cook the other side until golden.",
      "Serve with fresh berries and honey.",
    ],

    nutrition: {
      calories: 390,
      protein: "10g",
      carbohydrates: "58g",
      fat: "13g",
      fiber: "4g",
      sodium: "420mg",
    },

    tips: [
      "Do not overmix the pancake batter.",
      "Use medium heat to avoid burning.",
      "Add fresh berries just before serving.",
    ],
  },
];

var currentIndex = 0;

// Display Recipe
function displayData() {
  var currentRecipe = recipesList[currentIndex];

  // Warning
  var warning = "";

  if (currentRecipe.prepTime + currentRecipe.cookTime > 45) {
    warning = `
      <div class="time-warning d-flex px-3 py-3 rounded-2 align-items-center mb-3">
        <div class="me-3 text-danger">
          <i class="fa-solid fa-triangle-exclamation"></i>
        </div>
        <div>
          <p class="m-0 fw-bold">Extended Preparation Time</p>
          <p class="m-0 text-danger">
            This recipe requires more than 45 minutes to prepare. Plan accordingly!
          </p>
        </div>
      </div>
    `;
  }

  // Ingredients
  var ingredientsCartona = "";

  for (var i = 0; i < currentRecipe.ingredients.length; i++) {
    ingredientsCartona += `
      <li class="d-flex align-items-center mt-2">
        <div class="order rounded-5 d-flex align-items-center justify-content-center text-white fw-bold me-3 flex-shrink-0">
          ${i + 1}
        </div>
        <span>${currentRecipe.ingredients[i]}</span>
      </li>
    `;
  }

  // Instructions
  var instructionsCartona = "";

  for (var i = 0; i < currentRecipe.instructions.length; i++) {
    instructionsCartona += `
      <li class="d-flex align-items-center mb-3">
        <div class="order order1 rounded-4 d-flex align-items-center justify-content-center text-white fw-bold me-3 flex-shrink-0">
          ${i + 1}
        </div>
        <p class="text-muted mb-0">
          ${currentRecipe.instructions[i]}
        </p>
      </li>
    `;
  }

  // Tips
  var tipsCartona = "";

  for (var i = 0; i < currentRecipe.tips.length; i++) {
    tipsCartona += `
      <div class="card-box w-100 p-3 rounded-3 mb-3 d-flex align-items-center">
        <div class="me-3 card d-flex align-items-center justify-content-center rounded-5 flex-shrink-0">
         <svg class="svg-inline--fa fa-circle-check " aria-hidden="true" focusable="false" data-prefix="fas" data-icon="circle-check" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" data-fa-i2svg=""><path fill="currentColor" d="M256 512A256 256 0 1 0 256 0a256 256 0 1 0 0 512zM369 209L241 337c-9.4 9.4-24.6 9.4-33.9 0l-64-64c-9.4-9.4-9.4-24.6 0-33.9s24.6-9.4 33.9 0l47 47L335 175c9.4-9.4 24.6-9.4 33.9 0s9.4 24.6 0 33.9z"></path></svg>
        </div>
        <p class="m-0 text-muted">${currentRecipe.tips[i]}</p>
      </div>
    `;
  }

  // Nutrition
  var nutritionCartona = `
  <div class="col-12 col-lg-6">
    <div class="d-flex justify-content-between  bg-light p-3 rounded-2 align-items-center">
       <div class="d-flex align-items-center ">
         <div class="d-flex justify-content-center rounded-3 me-3 align-items-center card-1">
      <svg class="svg-inline--fa fa-fire" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="fire" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" data-fa-i2svg=""><path fill="currentColor" d="M159.3 5.4c7.8-7.3 19.9-7.2 27.7 .1c27.6 25.9 53.5 53.8 77.7 84c11-14.4 23.5-30.1 37-42.9c7.9-7.4 20.1-7.4 28 .1c34.6 33 63.9 76.6 84.5 118c20.3 40.8 33.8 82.5 33.8 111.9C448 404.2 348.2 512 224 512C98.4 512 0 404.1 0 276.5c0-38.4 17.8-85.3 45.4-131.7C73.3 97.7 112.7 48.6 159.3 5.4zM225.7 416c25.3 0 47.7-7 68.8-21c42.1-29.4 53.4-88.2 28.1-134.4c-4.5-9-16-9.6-22.5-2l-25.2 29.3c-6.6 7.6-18.5 7.4-24.7-.5c-16.5-21-46-58.5-62.8-79.8c-6.3-8-18.3-8.1-24.7-.1c-33.8 42.5-50.8 69.3-50.8 99.4C112 375.4 162.6 416 225.7 416z"></path></svg>
      
     </div>
        <p class="m-0 fw-bold text-muted">Calories</p>
      </div>
      <span class="fs-4 fw-bold text-dark ms-auto">
        ${currentRecipe.nutrition.calories}
      </span>
    </div>
  </div>

  <div class="col-12 col-lg-6">
     <div class="d-flex justify-content-between  bg-light p-3 rounded-2 align-items-center">
       <div class="d-flex align-items-center ">
         <div class="d-flex justify-content-center rounded-3 me-3 align-items-center card-1 card2">
      <svg class="svg-inline--fa fa-dumbbell" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="dumbbell" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 512" data-fa-i2svg=""><path fill="currentColor" d="M96 64c0-17.7 14.3-32 32-32h32c17.7 0 32 14.3 32 32V224v64V448c0 17.7-14.3 32-32 32H128c-17.7 0-32-14.3-32-32V384H64c-17.7 0-32-14.3-32-32V288c-17.7 0-32-14.3-32-32s14.3-32 32-32V160c0-17.7 14.3-32 32-32H96V64zm448 0v64h32c17.7 0 32 14.3 32 32v64c17.7 0 32 14.3 32 32s-14.3 32-32 32v64c0 17.7-14.3 32-32 32H544v64c0 17.7-14.3 32-32 32H480c-17.7 0-32-14.3-32-32V288 224 64c0-17.7 14.3-32 32-32h32c17.7 0 32 14.3 32 32zM416 224v64H224V224H416z"></path></svg>
     </div>
        <p class="m-0 fw-bold text-muted">Protein</p>
      </div>
      <span class="fs-4 fw-bold text-dark ms-auto">
        ${currentRecipe.nutrition.protein}
      </span>
    </div>
  </div>

  <div class="col-12 col-lg-6">
     <div class="d-flex justify-content-between  bg-light p-3 rounded-2 align-items-center">
       <div class="d-flex align-items-center ">
         <div class="d-flex justify-content-center rounded-3 me-3 align-items-center card-1 card3">
     <svg class="svg-inline--fa fa-wheat-awn" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="wheat-awn" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" data-fa-i2svg=""><path fill="currentColor" d="M505 41c9.4-9.4 9.4-24.6 0-33.9s-24.6-9.4-33.9 0L383 95c-9.4 9.4-9.4 24.6 0 33.9s24.6 9.4 33.9 0l88-88zM305.5 27.3c-6.2-6.2-16.4-6.2-22.6 0L271.5 38.6c-37.5 37.5-37.5 98.3 0 135.8l10.4 10.4-30.5 30.5c-3.4-27.3-15.5-53.8-36.5-74.8l-11.3-11.3c-6.2-6.2-16.4-6.2-22.6 0l-11.3 11.3c-37.5 37.5-37.5 98.3 0 135.8l10.4 10.4-30.5 30.5c-3.4-27.3-15.5-53.8-36.5-74.8L101.8 231c-6.2-6.2-16.4-6.2-22.6 0L67.9 242.3c-37.5 37.5-37.5 98.3 0 135.8l10.4 10.4L9.4 457.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0l68.9-68.9 12.2 12.2c37.5 37.5 98.3 37.5 135.8 0l11.3-11.3c6.2-6.2 6.2-16.4 0-22.6l-11.3-11.3c-21.8-21.8-49.6-34.1-78.1-36.9l31.9-31.9 12.2 12.2c37.5 37.5 98.3 37.5 135.8 0l11.3-11.3c6.2-6.2 6.2-16.4 0-22.6l-11.3-11.3c-21.8-21.8-49.6-34.1-78.1-36.9l31.9-31.9 12.2 12.2c37.5 37.5 98.3 37.5 135.8 0L486.5 231c6.2-6.2 6.2-16.4 0-22.6L475.2 197c-5.2-5.2-10.6-9.8-16.4-13.9L505 137c9.4-9.4 9.4-24.6 0-33.9s-24.6-9.4-33.9 0l-59.4 59.4c-20.6-4.4-42-3.7-62.3 2.1c6.1-21.3 6.6-43.8 1.4-65.3L409 41c9.4-9.4 9.4-24.6 0-33.9s-24.6-9.4-33.9 0L329.1 52.9c-3.7-5-7.8-9.8-12.4-14.3L305.5 27.3z"></path></svg></div>
      
      <p class="m-0 fw-bold text-muted">Carbohydrates</p>
      </div>
      <span class="fs-4 fw-bold text-dark ms-auto">
        ${currentRecipe.nutrition.carbohydrates}
      </span>
    </div>
  </div>

  <div class="col-12 col-lg-6">
    <div class="d-flex justify-content-between  bg-light p-3 rounded-2 align-items-center">
       <div class="d-flex align-items-center ">
         <div class="d-flex justify-content-center rounded-3 me-3 align-items-center card-1 card4">
   <svg class="svg-inline--fa fa-droplet" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="droplet" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512" data-fa-i2svg=""><path fill="currentColor" d="M192 512C86 512 0 426 0 320C0 228.8 130.2 57.7 166.6 11.7C172.6 4.2 181.5 0 191.1 0h1.8c9.6 0 18.5 4.2 24.5 11.7C253.8 57.7 384 228.8 384 320c0 106-86 192-192 192zM96 336c0-8.8-7.2-16-16-16s-16 7.2-16 16c0 61.9 50.1 112 112 112c8.8 0 16-7.2 16-16s-7.2-16-16-16c-44.2 0-80-35.8-80-80z"></path></svg>
   
      </div>
   <p class="m-0 fw-bold text-muted">Fat</p>
      </div>
      <span class="fs-4 fw-bold text-dark ms-auto">
        ${currentRecipe.nutrition.fat}
      </span>
    </div>
  </div>

  <div class="col-12 col-lg-6">
    <div class="d-flex justify-content-between  bg-light p-3 rounded-2 align-items-center">
       <div class="d-flex align-items-center ">
         <div class="d-flex justify-content-center rounded-3 me-3 align-items-center card-1 card5">
  <svg class="svg-inline--fa fa-seedling" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="seedling" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" data-fa-i2svg=""><path fill="currentColor" d="M512 32c0 113.6-84.6 207.5-194.2 222c-7.1-53.4-30.6-101.6-65.3-139.3C290.8 46.3 364 0 448 0h32c17.7 0 32 14.3 32 32zM0 96C0 78.3 14.3 64 32 64H64c123.7 0 224 100.3 224 224v32V480c0 17.7-14.3 32-32 32s-32-14.3-32-32V320C100.3 320 0 219.7 0 96z"></path></svg>  </div>
    
  <p class="m-0 fw-bold text-muted">Fiber</p>
      </div>
      <span class="fs-4 fw-bold text-dark ms-auto">
        ${currentRecipe.nutrition.fiber}
      </span>
    </div>
  </div>

  <div class="col-12 col-lg-6">
    <div class="d-flex justify-content-between  bg-light p-3 rounded-2 align-items-center">
       <div class="d-flex align-items-center ">
         <div class="d-flex justify-content-center rounded-3 me-3 align-items-center card-1 card6">
<svg class="svg-inline--fa fa-cube" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="cube" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" data-fa-i2svg=""><path fill="currentColor" d="M234.5 5.7c13.9-5 29.1-5 43.1 0l192 68.6C495 83.4 512 107.5 512 134.6V377.4c0 27-17 51.2-42.5 60.3l-192 68.6c-13.9 5-29.1 5-43.1 0l-192-68.6C17 428.6 0 404.5 0 377.4V134.6c0-27 17-51.2 42.5-60.3l192-68.6zM256 66L82.3 128 256 190l173.7-62L256 66zm32 368.6l160-57.1v-188L288 246.6v188z"></path></svg>  
       </div>
  <p class="m-0 fw-bold text-muted">Sodium</p>
      </div>
      <span class="fs-4 fw-bold text-dark ms-auto">
   
${currentRecipe.nutrition.sodium}
      </span>
    </div>
  </div>
`;

  var cartona = `
    <!-- Left Side -->
    <div class="left-side rounded-2 col-12 col-lg-4">

      <div class="position-relative rounded-2">

        <img
          class="w-100 rounded-2"
          src="${currentRecipe.image}"
          alt="${currentRecipe.name}"
        />

       
       
<div class="div-top position-absolute z-3 bg-light p-1 rounded-5">
  <div class="d-flex justify-content-center align-items-center px-2">
  <svg class="svg-inline--fa fa-star text-warning" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="star" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512" data-fa-i2svg=""><path fill="currentColor" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"></path></svg>
    <span class="fw-bold p-1">${currentRecipe.rating}</span>
    <span class="text-muted">
      (${currentRecipe.reviews} reviews)
    </span>
  </div>
</div>

<div class="div-bottom m-3 position-absolute row bg-light p-3 rounded-5">

  <div class="card1 col-4 text-center">
   <svg class="svg-inline--fa fa-clock" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="clock" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" data-fa-i2svg=""><path fill="currentColor" d="M256 0a256 256 0 1 1 0 512A256 256 0 1 1 256 0zM232 120V256c0 8 4 15.5 10.7 20l96 64c11 7.4 25.9 4.4 33.3-6.7s4.4-25.9-6.7-33.3L280 243.2V120c0-13.3-10.7-24-24-24s-24 10.7-24 24z"></path></svg>
    <p class="text-muted m-0">Prep Time</p>
    <p class="fw-bold text-dark m-0">
      ${currentRecipe.prepTime} min
    </p>
  </div>

  <div class="card2 col-4 text-center">
  <svg class="svg-inline--fa fa-fire-burner" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="fire-burner" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 512" data-fa-i2svg=""><path fill="currentColor" d="M293.5 3.8c19.7 17.8 38.2 37 55.5 57.7c7.9-9.9 16.8-20.7 26.5-29.5c5.6-5.1 14.4-5.1 20 0c24.7 22.7 45.6 52.7 60.4 81.1c14.5 28 24.2 58.8 24.2 79C480 280 408.7 352 320 352c-89.7 0-160-72.1-160-159.8c0-26.4 12.7-60.7 32.4-92.6c20-32.4 48.1-66.1 81.4-95.8c2.8-2.5 6.4-3.8 10-3.7c3.5 0 7 1.3 9.8 3.8zM370 273c30-21 38-63 20-96c-2-4-4-8-7-12l-36 42s-58-74-62-79c-30 37-45 58-45 82c0 49 36 78 81 78c18 0 34-5 49-15zM32 288c0-17.7 14.3-32 32-32H96c17.7 0 32 14.3 32 32s-14.3 32-32 32v64H544V320c-17.7 0-32-14.3-32-32s14.3-32 32-32h32c17.7 0 32 14.3 32 32v96c17.7 0 32 14.3 32 32v64c0 17.7-14.3 32-32 32H32c-17.7 0-32-14.3-32-32V416c0-17.7 14.3-32 32-32V288zM320 480a32 32 0 1 0 0-64 32 32 0 1 0 0 64zm160-32a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zM192 480a32 32 0 1 0 0-64 32 32 0 1 0 0 64z"></path></svg>
    <p class="text-muted m-0">Cook Time</p>
    <p class="fw-bold text-dark m-0">
      ${currentRecipe.cookTime} min
    </p>
  </div>

  <div class="card3 col-4 text-center">
    <svg class="svg-inline--fa fa-users" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="users" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 512" data-fa-i2svg=""><path fill="currentColor" d="M144 0a80 80 0 1 1 0 160A80 80 0 1 1 144 0zM512 0a80 80 0 1 1 0 160A80 80 0 1 1 512 0zM0 298.7C0 239.8 47.8 192 106.7 192h42.7c15.9 0 31 3.5 44.6 9.7c-1.3 7.2-1.9 14.7-1.9 22.3c0 38.2 16.8 72.5 43.3 96c-.2 0-.4 0-.7 0H21.3C9.6 320 0 310.4 0 298.7zM405.3 320c-.2 0-.4 0-.7 0c26.6-23.5 43.3-57.8 43.3-96c0-7.6-.7-15-1.9-22.3c13.6-6.3 28.7-9.7 44.6-9.7h42.7C592.2 192 640 239.8 640 298.7c0 11.8-9.6 21.3-21.3 21.3H405.3zM224 224a96 96 0 1 1 192 0 96 96 0 1 1 -192 0zM128 485.3C128 411.7 187.7 352 261.3 352H378.7C452.3 352 512 411.7 512 485.3c0 14.7-11.9 26.7-26.7 26.7H154.7c-14.7 0-26.7-11.9-26.7-26.7z"></path></svg>
    <p class="text-muted m-0">Servings</p>
    <p class="fw-bold text-dark m-0">
      ${currentRecipe.servings} people
    </p>
  </div>

</div>
      </div>

    </div>

    <!-- Right Side -->
    <div class="right-side bg-white rounded-2 position-relative col-12 px-4 col-lg-8 overflow-y-auto">

        <!-- Status -->
        <div class="mt-3" id="recipeStatus">
          ${warning}
        </div>

        
        <div class="top ps-2 mt-4">
          <span class="sp1 p-1 mx-2 fw-semibold rounded-5">
            ${currentRecipe.category}
          </span>

          <span class="sp2 p-1 fw-semibold rounded-5">
            ${currentRecipe.difficulty}
          </span>
        </div>

        <!-- Recipe Header -->
        <div class="header mt-3 ps-2 d-flex justify-content-between align-items-start">

          <div>
            <h3 class="fw-bold">${currentRecipe.name}</h3>

            <p class="text-muted">
              ${currentRecipe.description}
            </p>
          </div>

         
        </div>

        <div class="content mt-3">

          <ul class="nav nav-tabs" id="recipeTabs" role="tablist">

            <li class="nav-item" role="presentation">
              <button
                class="nav-link active"
                id="ingredients-tab"
                data-bs-toggle="tab"
                data-bs-target="#ingredients"
                type="button"
                role="tab"
              >
                Ingredients
              </button>
            </li>

            <li class="nav-item" role="presentation">
              <button
                class="nav-link"
                id="instructions-tab"
                data-bs-toggle="tab"
                data-bs-target="#instructions"
                type="button"
                role="tab"
              >
                Instructions
              </button>
            </li>

            <li class="nav-item" role="presentation">
              <button
                class="nav-link"
                id="nutrition-tab"
                data-bs-toggle="tab"
                data-bs-target="#nutrition"
                type="button"
                role="tab"
              >
                Nutrition
              </button>
            </li>

            <li class="nav-item" role="presentation">
              <button
                class="nav-link"
                id="tips-tab"
                data-bs-toggle="tab"
                data-bs-target="#tips"
                type="button"
                role="tab"
              >
                Chef's Tips
              </button>
            </li>

          </ul>

          <div class="tab-content my-4 py-2" id="recipeTabContent">

            <!-- Ingredients -->
            <div
              class="sec-1 tab-pane fade show active"
              id="ingredients"
              role="tabpanel"
            >
              <ul class="list-unstyled">
                ${ingredientsCartona}
              </ul>
            </div>

            <!-- Instructions -->
            <div
              class="sec-2 bg-light tab-pane fade p-3 rounded-2"
              id="instructions"
              role="tabpanel"
            >
              <ol class="list-unstyled">
                ${instructionsCartona}
              </ol>
            </div>

            <!-- Nutrition -->
            <div
              class="sec-3 bg-white tab-pane fade"
              id="nutrition"
              role="tabpanel"
            >
              <div class="row g-3">
                ${nutritionCartona}
              </div>
            </div>

            <!-- Tips -->
            <div
              class="sec-4 bg-white tab-pane fade"
              id="tips"
              role="tabpanel"
            >
              ${tipsCartona}
            </div>

          </div>
        </div>

        <!-- Bottom Button -->
        <div class="line my-4 pt-2"></div>

        <div class="button my-5">
          <button id="nextRecipe" class="btn text-white p-2">
            <i class="fa-solid fa-rotate me-2"></i>
            Try Another Recipe
          </button>
        </div>

      
    </div>
  `;

  document.getElementById("rowData").innerHTML = cartona;

  // Next Recipe
  document.getElementById("nextRecipe").addEventListener("click", function () {
    currentIndex++;

    if (currentIndex >= recipesList.length) {
      currentIndex = 0;
    }

    displayData();
  });
}
displayData();


