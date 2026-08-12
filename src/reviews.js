$(document).on('ready', function() {  
    var response = $.ajax('https://student.computing.edgehill.ac.uk/~walshd/cis1110api/product-reviews/bikeoil'); 
    response.done(function(data) {  
        for (var idx = 0; idx < data.length; idx++) { 
            var user = data[idx].nickname;  
            var reviewText = data[idx].review;  
            var starRating = data[idx].rating;  //sets variables for review contents

            if (idx < 5) { //gets first 5 reviews for dislay  
                var titles = document.getElementsByClassName('reviewName'); 
                titles[idx].innerHTML = user;  
                var reviews = document.getElementsByClassName('reviewContent'); 
                reviews[idx].innerHTML = reviewText; 

        }   else { //else creates new sections into the html when review button is clicked to display rest of reviews
                var reviewEntry = document.createElement('li');  
                reviewEntry.className = 'review newreview';  
                document.getElementById('reviews').appendChild(reviewEntry); 
                var newImg = document.createElement('img'); 
                newImg.className = 'reviewImage'; 
                newImg.src = "robot_juice_images/reviewIcon1.jpg"; 
                reviewEntry.appendChild(newImg); 
                var newSection = document.createElement('Section');
                newDiv.className = 'reviewMiddle'; 
                reviewEntry.appendChild(newSection); 
                var newTitleTag = document.createElement('p'); 
                newTitleTag.className = 'reviewName';
                var newTitle = document.createTextNode(user); 
                newTitleTag.appendChild(newTitle); 
                newSection.appendChild(newTitleTag); 
                var newReviewTag = document.createElement('p'); 
                newReviewTag.className = 'reviewContent'; 
                var newReview = document.createTextNode(reviewText); 
                newReviewTag.appendChild(newReview); 
                reviewEntry.appendChild(newReviewTag); 
                reviewEntry.style.display = "none"; 
        }
        var middleSections = document.getElementsByClassName('reviewmiddle'); //gets variables ready to put reviews into html
        var showOfStars = document.createElement('Stars');

        showOfStars.className = 'Stars'; 
        var rStars = document.createElement('h2'); 
        rStars.className = 'redstars'; 
        var gStars = document.createElement('h2'); 
        gStars.className = 'greystars'; 

        showOfStars.appendChild(rStars); 
        showOfStars.appendChild(gStars);

        if (starRating == 0) {  //If else that determine number of star per review to display
            var redStars = document.createTextNode('');
            var greyStars = document.createTextNode('*****');
        } 
        else if (starRating == 1) {
            var redStars = document.createTextNode('*');
            var greyStars = document.createTextNode('****');
        } 
        else if (starRating == 2) {
            var redStars = document.createTextNode('**');
            var greyStars = document.createTextNode('***');
        } 
        else if (starRating == 3) {
            var redStars = document.createTextNode('***');
            var greyStars = document.createTextNode('**');
        } 
        else if(starRating == 4) {
            var redStars = document.createTextNode('****');
            var greyStars = document.createTextNode('*');
        } 
        else {
            var redStars = document.createTextNode('*****');
            var greyStars = document.createTextNode('');
        }
        rStars.appendChild(redStars); 
        gStars.appendChild(greyStars);
        middleSections[idx].insertBefore(showOfStars, middleSections[idx].firstChild); 
      }
    });
  
    $('#RevealReviews').on('click', function(event) { //reveals the reviews onc eht button RevealsReviews is clicked
    event.preventDefault();
    var toggleReviews = document.getElementById("Read all Reviews");
    var addedReviews = document.getElementsByClassName('newReview');
    if (toggleReviews.className === "Rhidden") {
        toggleReviews.className = "Rshown";
        for (var i = 0; i < addedReviews.length; i++) {
            addedReviews[i].style.display = "grid";
        }
    } 
    else {
        toggleReviews.className = "Rhidden";
        for (var i = 0; i < addedReviews.length; i++) {
            addedReviews[i].style.display = "none";
        }
    }
    });
});
  