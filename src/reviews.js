// Loads review data from reviews.json, populates the first five
// visible reviews, and creates additional hidden reviews.

$(document).ready(function () {

    const reviewList = document.getElementById("reviews");
    const revealButton = document.getElementById("RevealReviews");
    
    // Stop the script if the review section is not present.
    if (!reviewList || !revealButton) {
        return;
    }

    $.ajax({url: "reviews.json", dataType: "json"}).done(function (data) {

        const visibleReviews = document.getElementsByClassName("Review");

        data.forEach(function (reviewData, index) {

            const user = reviewData.nickname;
            const reviewText = reviewData.review;
            const starRating = reviewData.rating;

            // Populate the first five reviews visible in product.html
            if (index < 5) {

                const review = visibleReviews[index];

                review.getElementsByClassName("reviewName")[0].textContent = user;
                review.getElementsByClassName("reviewContent")[0].textContent = reviewText;
                review.getElementsByClassName("reviewStars")[0].innerHTML = createStars(starRating);

            }

            // Create additional reviews and initially hide them
            else {
                const newReview = createReviewEntry(
                    user,
                    reviewText,
                    starRating
                );

                reviewList.appendChild(newReview);
            }
        });
    })

    .fail(function () {
        console.error("Unable to load reviews.json.");
    });


    // Toggles additional reviews between visible and hidden.
    revealButton.addEventListener("click", function (event) {

        event.preventDefault();

        const addedReviews =
            document.getElementsByClassName("newReview");

        if (addedReviews.length === 0) {
            return;
        }

        const reviewsAreHidden =
            addedReviews[0].style.display === "none";

        for (let i = 0; i < addedReviews.length; i++) {
            addedReviews[i].style.display =
                reviewsAreHidden ? "grid" : "none";
        }

        revealButton.textContent =
            reviewsAreHidden ? "Hide Reviews" : "Read All Reviews";
    });

});

// Creates a hidden review row for reviews after the first five.
function createReviewEntry(user, reviewText, starRating) {

    const reviewEntry = document.createElement("li");
    reviewEntry.className = "Review newReview";
    reviewEntry.style.display = "none";


    const reviewImage = document.createElement("img");
    reviewImage.className = "reviewImage roundedReviewImage";
    reviewImage.src = "images/reviewicon1.jpg";
    reviewImage.alt = "Review Icon";

    reviewEntry.appendChild(reviewImage);


    const reviewMiddle = document.createElement("section");
    reviewMiddle.className = "reviewMiddle";


    const stars = document.createElement("p");
    stars.className = "reviewStars";
    stars.innerHTML = createStars(starRating);

    reviewMiddle.appendChild(stars);


    const reviewName = document.createElement("p");
    reviewName.className = "reviewName";
    reviewName.textContent = user;

    reviewMiddle.appendChild(reviewName);
    reviewEntry.appendChild(reviewMiddle);


    const reviewContent = document.createElement("p");
    reviewContent.className = "reviewContent";
    reviewContent.textContent = reviewText;

    reviewEntry.appendChild(reviewContent);

    return reviewEntry;
}


// Converts a numeric rating into red and black star characters.
function createStars(rating) {

    const redStars = "*".repeat(rating);
    const blackStars = "*".repeat(5 - rating);

    return (
        '<span class="redStars">' +
        redStars +
        '</span>' +
        '<span class="blackStars">' +
        blackStars +
        '</span>'
    );
}