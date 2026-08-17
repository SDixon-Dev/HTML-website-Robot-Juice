// Handles switching the main product image when a thumbnail is clicked.

document.addEventListener("DOMContentLoaded", function () {

    const thumbnails = document.querySelectorAll(".productImages");
    const mainImage = document.getElementById("MainProductImage");

    // Stop the script if the product gallery is not present on the page
    if (!mainImage || thumbnails.length === 0) {
        return;
    }

    thumbnails.forEach(function (thumbnail) {

        thumbnail.addEventListener("click", function () {

            // Display the large image linked to the selected thumbnail.
            mainImage.src = thumbnail.dataset.large;

            // Remove active styling from all thumbnails.
            thumbnails.forEach(function (image) {
                image.classList.remove("activeThumbnail");
            });

            // Highlight the thumbnail that was clicked.
            thumbnail.classList.add("activeThumbnail");
        });

    });

});