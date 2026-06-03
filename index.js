/* =========================================
   CONFIG
========================================= */

const FIVE_STAR_REVIEWS = [
  "Visited RidersCafe last weekend and had a great experience. The momos were fresh and the cold coffee was excellent.",
  "One of the better cafes in Dehradun. Food quality is consistent and the staff is polite.",
  "The chicken fried rice here is genuinely good. Portion size is fair for the price.",
  "Tried the BBQ chicken pizza and was impressed. Will definitely order again.",
  "RidersCafe has become our regular spot in Raipur. The burgers are well made and the service is quick.",
  "Good ambiance, decent pricing, and the food arrives hot. Happy with the overall experience.",
  "The Manchurian here is one of the best I have had in Dehradun. Highly recommend it.",
  "Visited with family and everyone enjoyed the meal. The Chinese section on the menu is solid.",
  "The cheesecake was surprisingly good. Did not expect such quality from a cafe in this area.",
  "Fast service and fresh food. The chicken roll is a must try.",
  "Affordable prices and good taste. The loaded fries were a highlight for us.",
  "Tried the Bombay roll and the cold coffee combo. Both were excellent.",
  "RidersCafe near Kidduwala Road is a hidden gem. The momos and soupy noodles are very good.",
  "The burger here tastes better than most places in Dehradun. Bun is soft and the filling is generous.",
  "Consistent quality every time we visit. The hakka noodles are always on point.",
  "Great place for a quick meal. The spring rolls and chicken strips are worth ordering.",
  "The milkshake flavors are really good. Butterscotch and chocolate are personal favorites.",
  "Service was prompt and the food quality was better than expected for the price range.",
  "Tried the white sauce pasta and it was well prepared. Will be coming back.",
  "One of the few cafes in Raipur Dehradun that maintains quality consistently.",
  "The chicken lollipop was well seasoned and the portion was decent.",
  "Mojitos are refreshing and reasonably priced. Good option for a quick visit.",
  "The chole bhature here is properly made. A good option beyond just the Chinese menu.",
  "Ordered the brownie crepe and it was genuinely delicious. Good dessert option.",
  "RidersCafe has a good variety on the menu. Something for everyone in the group.",
  "The fried chicken combo is value for money. Six pieces for a fair price.",
  "Cheese corn momos are unique and well executed. Glad we tried them.",
  "The hot and sour soup was warming and well balanced. Good starter before the main course.",
  "Visited in the evening and the place had a nice vibe. Food was fresh and tasty.",
  "The staff was friendly and attentive. The chicken tikka sandwich was well made.",
  "Good option for students and families alike. Prices are reasonable and food quality is solid.",
  "The red sauce pasta was flavourful and the portion size was satisfying.",
  "Cold coffee here is one of the better ones I have tried in Dehradun.",
  "Chicken nuggets and loaded fries make for a great snack combination here.",
  "The waffle was crispy and well presented. Desserts at RidersCafe are underrated.",
  "Tried the biryani on a recommendation and it did not disappoint. Flavours were good.",
  "The manchow soup had the right consistency and heat. Exactly what I was looking for.",
  "Good food and clean seating area. Will recommend to friends visiting the Raipur area.",
  "The BBQ pizza was cheesy and well baked. Crust was perfectly done.",
  "Ordered the chicken wings and they were properly spiced. A good snack with cold coffee.",
  "One of the most consistent cafes in this part of Dehradun. Quality has not dropped over time.",
  "The grilled sandwich was simple but very well made. Good for a light meal.",
  "Visited twice this month and both experiences were positive. Reliable food and service.",
  "The fresh mango juice was a nice change from the usual soft drinks. Good quality.",
  "Chocolate crepe was well made and not overly sweet. A balanced dessert option.",
  "The chicken pop is addictive. Ordered extra on the second visit.",
  "Staff handled a large order quickly and without errors. Good team management.",
  "The cheese fries were generous with toppings and tasted fresh.",
  "Biscoff cheesecake here is genuinely impressive for a local cafe. Worth trying.",
  "Hakka noodles with chicken are well seasoned and come in a good portion.",
  "The cafe is conveniently located and the food justifies the visit.",
  "Gol gappe were fresh and the pani was well prepared. Unexpected but pleasant.",
  "The veg manchurian gravy was thick and flavourful. Rice pairing was good.",
  "Quick turnaround on orders and consistently good food. That is all one needs.",
  "The kebabs were tender and well marinated. A solid addition to the menu.",
  "Tried the blueberry mojito and it was refreshing. Good beverage selection overall.",
  "The chicken tikka roll is filling and well prepared. A complete meal on its own.",
  "Reliable cafe with a wide menu. Hard to go wrong with most items here.",
  "The corn cheese pizza is simple but satisfying. Good for a light meal.",
  "Service has always been polite on every visit. The food quality matches the hospitality.",
  "The nuggets here are properly cooked and not oily. Good quality control.",
  "Fresh juices are reasonably priced and taste natural. The grape juice is recommended.",
  "Ordered delivery and the food arrived in good condition. Packaging was proper.",
  "The paratha was well made and the accompaniments were fresh.",
  "RidersCafe consistently delivers on taste and value. One of the better spots in Raipur.",
  "The chicken fried rice has a good wok flavour. Better than most places nearby.",
  "First visit but definitely not the last. The momos and cold coffee combination is great.",
  "Good cafe for a casual outing. The food is reliable and the prices are fair.",
  "The chocolate milkshake was thick and well blended. No complaints at all.",
  "Tried almost half the menu over multiple visits. Yet to have a bad dish here.",
];


const FOUR_STAR_REVIEWS = [
  "Good overall experience at Riders Cafe. The food was fresh and the service was reasonably quick.",
  "The momos were decent and the cold coffee was good. A reliable spot in Raipur Dehradun.",
  "Visited for the first time and found the menu quite varied. The burger was well made.",
  "Satisfactory experience. The Chinese food is consistently good here.",
  "The hakka noodles were flavourful. Service could be slightly faster but overall a good visit.",
  "Tried the loaded fries and the chicken roll. Both were good for the price.",
  "Reasonable food quality and pricing. The BBQ pizza was enjoyable.",
  "Good cafe experience. The milkshakes are well prepared and come in decent portions.",
  "The chicken lollipop was nicely done. Slight delay in service but the food made up for it.",
  "Overall a positive experience. The soupy noodles were comforting and well made.",
  "The cheesecake was good. Seating area was clean and the staff was cooperative.",
  "The spring rolls were crispy and well filled. Will consider visiting again.",
  "Decent spot for a casual meal. The fried rice was flavourful and portions were adequate.",
  "The cold coffee was well made. The cafe has a good selection for beverages.",
  "Good food at fair prices. The chicken tikka sandwich was satisfying.",
  "The pasta was decent. A bit more seasoning would have made it better but still enjoyable.",
  "Visited with colleagues and the food was well received. Good variety on the menu.",
  "The chicken wings were good. Waiting time was a little long but the taste was worth it.",
  "Satisfactory visit overall. The veg manchurian was nicely prepared.",
  "The burgers here are among the better ones in this part of Dehradun.",
  "Good ambiance for a casual outing. The food quality is consistent.",
  "The BBQ sandwich was tasty and filling. Good value for the price.",
  "Tried the biscoff cheesecake and it was quite good. Desserts here are worth trying.",
  "The mojito was refreshing. A good place to sit and relax with good food.",
  "Ordered the chicken nuggets and they were fresh and properly cooked.",
  "The menu has good variety. The Chinese section is particularly reliable.",
  "The grilled sandwich and fries combo is a good meal option at a fair price.",
  "Service was polite. The fried chicken pieces were well seasoned.",
  "Good cafe in the Raipur area. The noodles and momos are dependable choices.",
  "The manchow soup was good. A solid starter before the main meal.",
  "Decent experience overall. The chocolate crepe was enjoyable.",
  "The fresh juice options are good. Mango juice was naturally flavoured.",
  "The food quality is consistent across visits. A reliable option near Kidduwala Road.",
  "Good portion sizes and reasonable pricing. The chicken pop is addictive.",
  "The waffle was well made. A minor wait during peak hours but otherwise fine.",
  "Tried the chole bhature and it was well prepared. Better than expected.",
  "Good snack options on the menu. The cheese fries were satisfying.",
  "The red sauce pasta had good flavour. A decent option for pasta lovers.",
  "Casual and comfortable cafe. The chicken strips were properly cooked.",
  "The butter chicken was decent. A bit mild but enjoyable with the paratha.",
  "Good beverage selection. The almond milkshake was creamy and well done.",
  "Service was friendly. The hot and sour soup had a good kick to it.",
  "The biryani was flavourful. A good option when you want something filling.",
  "The corn cheese pizza is simple and satisfying. Good for a light meal.",
  "Staff was responsive and the food arrived at the right temperature.",
  "The chicken fried rice was well made. A dependable item on the menu.",
  "Ordered the brownie crepe and it was a good dessert experience.",
  "The fresh juices are a good alternative to soft drinks. Reasonably priced.",
  "Good cafe for families. The menu has options for all preferences.",
  "The chicken tikka roll was filling and the flavours were balanced.",
  "Decent visit overall. The veg fried rice was light and well seasoned.",
  "The kebabs were reasonably well prepared. A good non-veg option.",
  "Satisfactory experience. The cold coffee here is one of the better ones nearby.",
  "The cheese corn momos were interesting and well executed. Good variation.",
  "Blueberry mojito was nicely made. A good drink to pair with snacks.",
  "The burger bun was soft and the filling was generous. A good value meal.",
  "The seating area was clean and the overall experience was positive.",
  "Visited on a weekday and the service was attentive. Food quality was good.",
  "The chicken cutlets were fresh and not oily. A good lighter option.",
  "The ice cream portion was decent. A simple but enjoyable dessert.",
  "Good food quality maintained across multiple visits. A reliable local cafe.",
  "The hakka noodles and manchurian combination works well here.",
  "Reasonable café for the area. Most items on the menu are well executed.",
  "The packaging on delivery was good and the food quality held up well.",
  "The paratha was soft and fresh. Sides were adequately prepared.",
  "Good experience at RidersCafe. The staff handled the order efficiently.",
  "The grape juice was fresh and naturally flavoured. A good beverage choice.",
  "Tried the samosa and chaat. Both were well made for cafe standard.",
  "Overall a satisfying visit. The food was good and the pricing was fair.",
  "The chicken fingers were crispy and well seasoned. A reliable snack option.",
];

const THREE_STAR_REVIEWS = [
  "Average experience. The food was acceptable but nothing particularly stood out.",
  "The momos were decent but the service was slower than expected during our visit.",
  "Visited once and found the food satisfactory. Might return to try more items.",
  "The burger was okay. Expected a bit more flavour for the price.",
  "Reasonable cafe. The Chinese food was average compared to other places in Dehradun.",
  "The cold coffee was fine. Nothing exceptional but not disappointing either.",
  "Ordered the pasta and it was acceptable. Seasoning could have been better.",
  "The fries were decent but arrived lukewarm. The taste itself was okay.",
  "Average visit overall. The staff was polite but the food took longer than expected.",
  "The milkshake was fine. Not as thick as expected but the flavour was decent.",
  "Satisfactory experience. The food quality is consistent but not remarkable.",
  "The pizza was okay for the price. Expected a bit more from the toppings.",
  "Visited with a friend and the food was average. Service was cooperative though.",
  "The hakka noodles were neither great nor disappointing. A middle of the road experience.",
  "Decent place for a quick meal. Nothing extraordinary but the basics are covered.",
  "The chicken roll was acceptable. Expected better for a signature item.",
  "An average cafe experience. The menu has good variety but execution is inconsistent.",
  "The soup was okay. A bit more seasoning would have improved it significantly.",
  "Service was satisfactory. The food quality was acceptable for a casual visit.",
  "The dessert was decent. The cheesecake was slightly below expectation.",
  "Tried the fried chicken and it was average. Not bad but could be improved.",
  "The place is okay for a casual outing. Food is acceptable for the price range.",
  "The burger was decent but the bun was a bit dry. Overall an average experience.",
  "The mojito was fine. Nothing special but a reasonable drink for the price.",
  "The paratha was okay. Expected it to be fresher but it was acceptable overall.",
  "Average experience at RidersCafe. Some items were better than others.",
  "The veg fried rice was decent. A bit plain but satisfactory for a simple meal.",
  "The service was cooperative but not particularly attentive during our visit.",
  "The spring rolls were fine. Not crispy enough but the filling was decent.",
  "An okay experience. The food quality is average but consistent.",
  "The chicken strips were acceptable. A bit more seasoning would have helped.",
  "Visited during peak hours and the wait was longer than expected. Food was average.",
  "The cold coffee was decent. Nothing to rave about but acceptable quality.",
  "Tried a few items and the experience was satisfactory. Nothing remarkable though.",
  "The snacks were okay for the price. Execution could be more consistent.",
  "The Chinese menu is decent. Not the best in Dehradun but a reasonable option.",
  "The place is convenient and the food is acceptable. A fair experience overall.",
  "The waffles were average. Expected a better texture for the price.",
  "Ordered delivery and the food was average upon arrival. Packaging was okay.",
  "The staff was polite but the food quality was inconsistent across items.",
  "The butter chicken was okay. A bit on the milder side for the price.",
  "Decent cafe in the area. Not exceptional but serves its purpose for a casual meal.",
  "The milkshake portion was smaller than expected. Taste was acceptable though.",
  "The fries were a bit soggy on arrival. The flavour was fine otherwise.",
  "Average overall. Some items were good but a few were below expectation.",
  "The place has potential. Food quality needs to be more consistent.",
  "The biryani was decent but lacked depth of flavour. Expected more.",
  "A reasonable experience. The food is okay and the prices are fair.",
  "The ambiance is fine but the food quality needs improvement to match expectations.",
  "An average visit. The cafe is convenient but the food is not particularly memorable.",
];

const ONE_STAR_REVIEWS = [
  "The food quality was very poor and did not meet basic expectations for a cafe.",
  "Waited over forty minutes for a simple order. Completely unacceptable service.",
  "The momos were cold and clearly not freshly prepared. Very disappointing.",
  "The burger was inedible. The patty was undercooked and the bun was stale.",
  "The staff was rude and unhelpful when the order issue was raised.",
  "The food arrived in poor condition and the taste was far below standard.",
  "The cold coffee was terrible. It tasted artificial and was not worth the price.",
  "The order was completely wrong and the staff showed no urgency in correcting it.",
  "The place was not clean and the overall hygiene was a concern during the visit.",
  "Very poor value for money. The quality of food does not justify the pricing.",
  "The chicken wings were clearly not fresh. The smell was off and the taste was poor.",
  "Ordered delivery and the food was cold, poorly packed, and tasted stale.",
  "The pasta was overcooked and the sauce was completely flavourless. Very bad.",
  "Service was non-existent. Staff was indifferent and the wait was unreasonable.",
  "The pizza was not baked properly and the cheese was not melted. Very disappointing.",
  "The overall experience was deeply unsatisfactory from start to finish.",
  "The fries were cold and soggy. The cheese was congealed. A waste of money.",
  "The portion sizes are misleading compared to what is actually served.",
  "The milkshake was watery and tasted artificial. Not worth ordering.",
  "The management of the cafe needs serious improvement in both food and service.",
  "The hakka noodles were served cold and had almost no seasoning whatsoever.",
  "Very poor experience. The food quality has clearly declined from previous visits.",
  "The fried chicken was undercooked and oily. A very poor preparation.",
  "The staff ignored repeated requests for assistance during our visit.",
  "The dessert was a complete letdown. The cheesecake was neither fresh nor tasty.",
  "The soup was essentially hot water with minimal flavour or substance.",
  "The delivery order was missing items and the resolution took far too long.",
  "The cafe was unhygienic and the food quality reflected a lack of care.",
  "The butter chicken was watery and lacked any depth of flavour. Very poor.",
  "This was one of the worst dining experiences I have had in Dehradun.",
  "The spring rolls were cold and the filling was almost nonexistent.",
  "The order management is very poor. Multiple errors in a single visit.",
  "The waffle was burnt and still served without any acknowledgment of the issue.",
  "The freshness of ingredients was clearly compromised. Very concerning.",
  "The seating was dirty and the overall environment was not acceptable.",
  "The food took so long that it was barely warm when it finally arrived.",
  "The biryani was completely bland and the portion was far smaller than expected.",
  "Rude staff and poor food quality make this a place to avoid.",
  "The chicken roll was dry, tasteless, and clearly not freshly prepared.",
  "The burger was nothing like what is shown. Presentation and taste were both poor.",
  "A very disappointing experience given the reputation this cafe seems to have.",
  "The mojito had no freshness to it whatsoever. Tasted like a premix.",
  "The food quality is far below the standard expected for the prices charged here.",
  "Multiple items on the order were substandard. An overall very poor experience.",
  "The paratha was hard and the accompaniments were not fresh. Very below standard.",
  "The overall quality control at this cafe is very poor and needs urgent attention.",
  "The chicken lollipop was dry and overcooked. Nothing like what was expected.",
  "The service was dismissive and the food was served cold. Completely unacceptable.",
  "The noodles were clumped together and had no flavour. A very poor dish.",
  "Would not recommend this cafe to anyone based on the experience we had.",
];


const TWO_STAR_REVIEWS = [
  "The food quality did not match the expectations set by the menu description.",
  "Visited twice and the experience was below average on both occasions.",
  "The momos were dry and not fresh. Expected better from a cafe known for them.",
  "Service was slow and the food arrived cold. Not a pleasant experience overall.",
  "The burger was disappointing. The bun was stale and the filling lacked flavour.",
  "The cold coffee was overly sweet and not well balanced. Did not enjoy it.",
  "Ordered the pasta and it was undercooked. The sauce lacked flavour.",
  "The waiting time was excessive and the food quality did not justify the wait.",
  "The chicken roll was average at best. Expected more for the price charged.",
  "The fries were soggy and the cheese topping was sparse. Below expectation.",
  "The place was not particularly clean during our visit. Food was average at best.",
  "The pizza was not properly baked and the toppings were unevenly distributed.",
  "The milkshake was watery and lacked the flavour expected for the price.",
  "Service was inattentive and the order had an error that was not promptly corrected.",
  "The hakka noodles were bland and lacked the wok flavour expected from Chinese food.",
  "The chicken wings were not fresh. The quality was noticeably below standard.",
  "Visited during off-peak hours and still faced a significant delay in service.",
  "The dessert was not worth the price. The cheesecake lacked proper texture.",
  "The overall experience was below average. Food and service both need improvement.",
  "The soup was thin and lacked seasoning. Not a satisfactory experience.",
  "The portion sizes were smaller than what was described or shown on the menu.",
  "The fried chicken was oily and not properly drained. Left a poor impression.",
  "Ordered delivery and the food arrived in poor condition. Presentation was lacking.",
  "The staff seemed disorganised and the order took much longer than expected.",
  "The snacks were not fresh and the overall quality was below expectation.",
  "The Chinese food here is not up to the standard of other cafes in Dehradun.",
  "The experience was below what a cafe in this price range should offer.",
  "The burger patty was dry and overcooked. Did not enjoy the meal.",
  "The mojito was flat and lacked the freshness expected from a cold beverage.",
  "Food quality was inconsistent. Some items were okay but others were poor.",
  "The seating area was uncomfortable and the wait was longer than reasonable.",
  "The paratha was not fresh and the accompaniments were below standard.",
  "The biryani lacked flavour and the rice was not properly cooked.",
  "The spring rolls were soggy and the filling was minimal. Not recommended.",
  "The waffle was undercooked and the topping was insufficient for the price.",
  "The cafe has potential but the current quality does not justify regular visits.",
  "The order was incorrect and the correction took too long. Below average service.",
  "The fresh juice was not fresh. It tasted diluted and lacked natural flavour.",
  "The chicken tikka sandwich was dry and lacked adequate seasoning.",
  "The experience fell short of expectations in terms of both food and service.",
  "The noodles were overcooked and the sauce was too thin. Below standard.",
  "The staff was not attentive and multiple reminders were needed for the order.",
  "The food arrived inconsistently with some items early and others much later.",
  "The overall value for money was poor given the quality of food served.",
  "The dessert portion was too small for the price. Not a satisfying experience.",
  "The place was crowded and the management of orders was not handled well.",
  "The chicken pop was not fresh and the seasoning was off. Disappointing.",
  "Expected better quality given the pricing. The food did not justify the cost.",
  "The manchurian was too saucy without proper balance. Below average preparation.",
  "An overall unsatisfactory experience. Would need significant improvement to return.",
];



const GOOGLE_REVIEW_URL =
"https://g.page/r/CVNS3KKp7I-wEBM/review";

const RATING_LABELS = {
  1: "We're sorry to hear that 😔",
  2: "We appreciate your feedback 🙏",
  3: "Thank you for sharing your experience",
  4: "Great to hear! 😊",
  5: "Amazing! Thank you! 🚀"
};

/* =========================================
   REVIEW DATA
   (Will fill later)
========================================= */

const reviews = {
  1: ONE_STAR_REVIEWS,
  2: TWO_STAR_REVIEWS,
  3: THREE_STAR_REVIEWS,
  4: FOUR_STAR_REVIEWS,
  5: FIVE_STAR_REVIEWS
};

/* =========================================
   STATE
========================================= */

let selectedRating = null;
let selectedReview = null;

/* =========================================
   SCREEN HANDLER
========================================= */

function showScreen(id){

  document
    .querySelectorAll(".screen")
    .forEach(screen => {
      screen.classList.remove("active");
    });

  const target =
    document.getElementById(id);

  target.classList.add("active");

  window.scrollTo({
    top:0,
    behavior:"smooth"
  });

}

function goBack(){

  selectedReview = null;

  showScreen("screen-rating");

}

/* =========================================
   STAR LOGIC
========================================= */

const stars =
document.querySelectorAll(".star");

stars.forEach(star => {

  star.addEventListener("click", () => {

    const rating =
      Number(star.dataset.rating);

    setRating(rating);

  });

  star.addEventListener("mouseenter", () => {

    const rating =
      Number(star.dataset.rating);

    highlightStars(rating);

  });

});

document
.getElementById("stars")
.addEventListener("mouseleave", () => {

  if(selectedRating){
    highlightStars(selectedRating);
  }
  else{
    highlightStars(0);
  }

});

function highlightStars(rating){

  stars.forEach(star => {

    const current =
      Number(star.dataset.rating);

    star.classList.toggle(
      "lit",
      current <= rating
    );

  });

}

function setRating(rating){

  selectedRating = rating;

  highlightStars(rating);

  const label =
  document.getElementById(
    "ratingLabel"
  );

  label.textContent =
    RATING_LABELS[rating];

  const star =
  document.querySelector(
    `.star[data-rating="${rating}"]`
  );

  star.classList.remove("pop");

  void star.offsetWidth;

  star.classList.add("pop");

  setTimeout(() => {

    buildReviewScreen(rating);

    showScreen("screen-reviews");

  },400);

}

/* =========================================
   RANDOM REVIEW PICKER
========================================= */

function getRandomReviews(
  reviewPool,
  count = 5
){

  const shuffled =
    [...reviewPool];

  for(
    let i = shuffled.length - 1;
    i > 0;
    i--
  ){

    const j =
      Math.floor(
        Math.random() * (i + 1)
      );

    [shuffled[i], shuffled[j]]
      =
    [shuffled[j], shuffled[i]];

  }

  return shuffled.slice(0,count);

}

/* =========================================
   BUILD REVIEW SCREEN
========================================= */

function buildReviewScreen(rating){

  const display =
  document.getElementById(
    "ratingDisplay"
  );

  const starsHtml =
  Array.from(
    {length:5},
    (_,i)=>
    `<span style="color:${
      i < rating
      ? '#f59e0b'
      : '#cbd5e1'
    }">★</span>`
  ).join("");

  display.innerHTML = `
    <span class="stars-mini">
      ${starsHtml}
    </span>

    <span class="rating-text">
      ${rating} Star
    </span>
  `;

  const list =
  document.getElementById(
    "reviewList"
  );

  list.innerHTML = "";

  selectedReview = null;

  document.getElementById(
    "submitBtn"
  ).disabled = true;

  const selectedReviews =
  getRandomReviews(
    reviews[rating],
    5
  );

  selectedReviews.forEach(
    (text,index)=>{

      const card =
      document.createElement(
        "div"
      );

      card.className =
        "review-card";

      card.style.animationDelay =
        `${index * 0.06}s`;

      card.innerHTML =
      `<p>${text}</p>`;

      card.onclick = ()=>{

        document
        .querySelectorAll(
          ".review-card"
        )
        .forEach(card=>{
          card.classList.remove(
            "selected"
          );
        });

        card.classList.add(
          "selected"
        );

        selectedReview = text;

        document
        .getElementById(
          "submitBtn"
        )
        .disabled = false;

      };

      list.appendChild(card);

    }
  );

}

/* =========================================
   SUBMIT REVIEW
========================================= */

async function submitReview(){

  if(!selectedReview){
    return;
  }

  const btn =
  document.getElementById(
    "submitBtn"
  );

  btn.disabled = true;

  btn.innerHTML = `
    <span class="btn-icon">
      ⏳
    </span>

    <span class="btn-text">
      Copying...
    </span>
  `;

  try{

    await navigator.clipboard
      .writeText(
        selectedReview
      );

    document
    .getElementById(
      "reminderText"
    )
    .textContent =
      selectedReview;

    showScreen(
      "screen-success"
    );

    setTimeout(()=>{

      window.open(
        GOOGLE_REVIEW_URL,
        "_blank"
      );

    },600);

    showToast(
      "✅ Review copied successfully"
    );

  }
  catch(error){

    console.error(error);

    document
    .getElementById(
      "reminderText"
    )
    .textContent =
      selectedReview;

    showScreen(
      "screen-success"
    );

    showToast(
      "📋 Please copy review manually"
    );

  }

  btn.disabled = false;

  btn.innerHTML = `
    <span class="btn-icon">
      📋
    </span>

    <span class="btn-text">
      Copy & Open Google Reviews
    </span>

    <span class="btn-arrow">
      →
    </span>
  `;

}

/* =========================================
   OPEN AGAIN
========================================= */

function openGoogleAgain(){

  if(selectedReview){

    navigator.clipboard
    .writeText(
      selectedReview
    )
    .catch(()=>{});

  }

  window.open(
    GOOGLE_REVIEW_URL,
    "_blank"
  );

  showToast(
    "📋 Review copied again"
  );

}

/* =========================================
   TOAST
========================================= */

function showToast(message){

  const toast =
  document.getElementById(
    "toast"
  );

  toast.textContent =
    message;

  toast.classList.add(
    "show"
  );

  setTimeout(()=>{

    toast.classList.remove(
      "show"
    );

  },3000);

}

