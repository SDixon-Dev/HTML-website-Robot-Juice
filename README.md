# Robot Juice Website (HTML, CSS & JavaScript)

A responsive front-end website developed using **HTML, CSS and JavaScript**
for a fictional bicycle and motorcycle lubricant company called **Robot Juice**.

The project was originally developed as part of A University module and has been 
revisited and refined as part of a personal GitHub portfolio. The design adheres
to images provided for reference.

The website demonstrates responsive web design, CSS Grid and Flexbox layouts,
DOM manipulation, local JSON data loading, browser storage and interactive
JavaScript functionality.

------------------------------------------------------------------------

## Overview

Robot Juice is a fictional e-commerce-style website consisting of a homepage
and product page.

The homepage presents product information, news, a reader poll and competition,
while the product page provides an interactive product gallery, purchasing
controls, similar products and dynamically loaded customer reviews.

The original coursework implementation has been revisited to improve the
layout, responsiveness, JavaScript functionality, code organisation and
maintainability while retaining the original design and concept.

------------------------------------------------------------------------

## Features

-   Responsive homepage and product page.
-   Navigation between the Home and Products pages.
-   Responsive CSS Grid and Flexbox layouts.
-   Interactive product image gallery.
-   Product size and quantity dropdown controls.
-   Reader poll with locally stored vote totals.
-   Customer reviews loaded from a local JSON dataset.
-   Dynamic star ratings generated from review data.
-   Additional reviews generated using JavaScript.
-   Read All Reviews / Hide Reviews functionality.
-   Responsive navigation, product sections and review layouts.
-   Social media and external links.
-   Mobile-friendly layout adjustments.

------------------------------------------------------------------------

## Website Structure

```text
index.html
    │
    ├── Homepage content
    ├── Product information
    ├── Latest News
    └── Reader Poll
            │
            ▼
         poll.js
            │
            ▼
      Browser localStorage


product.html
    │
    ├── Product Gallery ───────► product.js
    │
    ├── Product Information
    │
    ├── Similar Products
    │
    └── Product Reviews
              │
              ▼
          reviews.js
              │
              ▼
          reviews.json
```

------------------------------------------------------------------------

## Files

| File / Folder | Purpose |
|---|---|
| `index.html` | Main homepage containing the banner, featured products, news, reader poll and competition. |
| `product.html` | Product page containing the image gallery, product information, purchasing controls, similar products and reviews. |
| `style.css` | Controls the visual appearance of the website including colours, typography, borders, spacing and component styling. |
| `grid.css` | Controls page layouts using CSS Grid, Flexbox and responsive media queries. |
| `poll.js` | Implements the homepage Reader Poll and stores vote totals using browser `localStorage`. |
| `reviews.js` | Loads review data, populates the first five reviews and dynamically creates additional reviews. |
| `product.js` | Implements the interactive product gallery and switches the main product image when thumbnails are selected. |
| `reviews.json` | Local JSON dataset containing customer names, review comments and star ratings. |
| `images/` | Contains product images, review icons, social media icons and other website imagery. |
| `reference designs` | Contains the reference images the website pages adhere to. |

------------------------------------------------------------------------

## Homepage

The homepage is defined in `index.html` and presents the main Robot Juice
website content.

It includes:

-   Robot Juice branding and navigation.
-   Main promotional banner.
-   Four featured product/information cards.
-   Latest News section.
-   Reader Poll.
-   Fictional competition.
-   Review and navigation information in the footer.

CSS Grid is used to display the Latest News and Reader Poll alongside each
other on larger screens, with the layout adapting for smaller displays.

------------------------------------------------------------------------

## Product Page

The product page is defined in `product.html` and simulates an e-commerce
product listing for Robot Juice Bike Oil.

It contains:

-   Product image gallery.
-   Large selected product image.
-   Product name and price.
-   Size selection.
-   Quantity selection.
-   Buy Now button.
-   Stockist link.
-   Social sharing links.
-   Product description.
-   Similar products.
-   Customer reviews.

The purchasing controls are demonstration interface elements and do not
perform real transactions.

------------------------------------------------------------------------

## Interactive Product Gallery

The product gallery is implemented through `product.js`.

Each thumbnail in `product.html` contains a `data-large` attribute referencing
the image that should be displayed as the main product image.

When a thumbnail is selected, JavaScript:

1. Detects the thumbnail click.
2. Reads its `data-large` image path.
3. Updates the main product image.
4. Removes the active styling from the previous thumbnail.
5. Applies the active styling to the selected thumbnail.

This functionality was added when the original coursework project was
revisited.

------------------------------------------------------------------------

## Product Reviews

Customer reviews are stored locally in:

```text
reviews.json
```

Each review contains:

```json
{
    "nickname": "ExampleUser",
    "review": "Example review text.",
    "rating": 5
}
```

`reviews.js` loads this data using AJAX.

The first five review rows already exist within `product.html` and are
automatically populated using the JSON data.

Reviews after the first five are dynamically created using JavaScript and
hidden when the page initially loads.

Selecting:

```text
Read All Reviews
```

reveals the additional reviews and changes the button to:

```text
Hide Reviews
```

Selecting the button again hides the additional reviews.

------------------------------------------------------------------------

## Review Star Ratings

Review ratings are generated dynamically rather than being permanently
written into the HTML.

The numeric rating stored in `reviews.json` is converted into a five-star
display.

For example:

```text
Rating: 5  →  *****
Rating: 4  →  *****
Rating: 3  →  *****
```

CSS classes distinguish the filled red stars from the remaining black stars.

This allows the visual rating to automatically reflect the rating stored in
the review dataset.

------------------------------------------------------------------------

## Reader Poll

The homepage Reader Poll is implemented in `poll.js`.

Users can select either:

```text
Yes
```

or:

```text
No
```

When a response is selected, JavaScript:

1. Retrieves the existing vote total.
2. Increases the appropriate vote count.
3. Stores the updated value using browser `localStorage`.
4. Updates the poll label to display the response total.

The use of `localStorage` allows the totals to persist when the page is
refreshed or revisited in the same browser.

The poll is a front-end demonstration and does not store global responses
from different users on a server.

------------------------------------------------------------------------

## Responsive Design

The website uses responsive CSS to adapt the layout for smaller screens.

Desktop layouts make use of:

-   CSS Grid.
-   Flexbox.
-   Multi-column content.
-   Horizontal navigation.

For screens below the defined responsive breakpoint, the website adjusts:

-   Navigation becomes vertically stacked.
-   Large desktop page padding is reduced.
-   Product sections adapt to the available width.
-   Latest News and Reader Poll stack vertically.
-   Product reviews use narrower responsive columns.
-   Similar products reduce from six to two columns.
-   Footer content stacks vertically.
-   Additional spacing prevents sections from overlapping or reaching page
    boundaries.

------------------------------------------------------------------------

## CSS Architecture

The styling is separated into two CSS files to make the project easier to
maintain.

### `grid.css`

Responsible primarily for **layout**, including:

-   CSS Grid.
-   Flexbox.
-   Navigation positioning.
-   Product gallery layout.
-   Review layout.
-   Footer layout.
-   Responsive media queries.

### `style.css`

Responsible primarily for **visual presentation**, including:

-   Colours.
-   Fonts.
-   Borders.
-   Spacing.
-   Buttons.
-   Product styling.
-   Review styling.
-   Navigation styling.
-   Footer appearance.

This separation makes it easier to troubleshoot layout and visual styling
independently.

------------------------------------------------------------------------

## Development Evolution

| Stage | Component | Purpose |
|---|---|---|
| Original Coursework | `index.html` | Develop the Robot Juice homepage from the supplied design. |
| Original Coursework | `product.html` | Develop the product and review page. |
| Layout Development | `grid.css` | Implement Grid and Flexbox page layouts. |
| Visual Styling | `style.css` | Reproduce the supplied Robot Juice visual design. |
| Poll Functionality | `poll.js` | Implement the interactive Reader Poll. |
| Review Functionality | `reviews.js` | Load and display customer review information. |
| Portfolio Refinement | `reviews.json` | Replace the unavailable external review API with a local dataset. |
| Portfolio Refinement | `product.js` | Add interactive product thumbnail switching. |
| Portfolio Refinement | Responsive CSS | Improve behaviour across smaller displays. |
| Portfolio Refinement | Code Refactoring | Reorganise and document HTML, CSS and JavaScript for maintainability. |

------------------------------------------------------------------------

## Repository Improvements

Following completion of the original university coursework, the project was
revisited and refined for inclusion in a personal development portfolio.

### Improvements made

-   Refined the homepage to more closely reproduce the original reference
    design.
-   Improved spacing, padding and alignment throughout the website.
-   Corrected navigation positioning and styling.
-   Added responsive navigation behaviour.
-   Improved the Latest News and Reader Poll layout.
-   Improved responsive behaviour for smaller displays.
-   Rebuilt the product page layout using CSS Grid.
-   Added styled product size and quantity controls.
-   Added an interactive product image gallery.
-   Added selected-thumbnail highlighting.
-   Improved the Similar Products section.
-   Redesigned the Product Reviews layout.
-   Added dynamically generated review star ratings.
-   Added Read All Reviews / Hide Reviews functionality.
-   Replaced the unavailable university review API with `reviews.json`.
-   Added browser `localStorage` to persist Reader Poll totals.
-   Improved mobile review sizing and text wrapping.
-   Improved responsive footer behaviour.
-   Refactored CSS into clearly organised sections.
-   Cleaned and documented HTML and JavaScript.
-   Added defensive JavaScript checks to make future troubleshooting easier.

------------------------------------------------------------------------

## Original Review API Replacement

The original coursework used an external university API to retrieve product
reviews.

The original implementation depended on a request similar to:

```javascript
$.ajax("external-review-api");
```

As this service is no longer available, the project was updated to use a
local JSON dataset:

```text
reviews.json
```

The existing AJAX-based approach was retained, allowing the project to
continue demonstrating asynchronous data loading without depending on an
unavailable external service.

------------------------------------------------------------------------

## Prerequisites

The project does not require a build system or package manager.

To run the website you need:

-   A modern web browser such as Chrome, Edge or Firefox.
-   A local development server.
-   Internet access for the externally hosted Google Fonts and jQuery CDN.

For development, **Visual Studio Code with the Live Server extension** can be
used.

------------------------------------------------------------------------

## Running the Project

### 1. Clone or download the repository

Open the project folder in Visual Studio Code.

### 2. Install Live Server

In Visual Studio Code:

1. Open **Extensions**.
2. Search for **Live Server**.
3. Install the Live Server extension.

### 3. Start the website

Right-click:

```text
index.html
```

and select:

```text
Open with Live Server
```

The website will then open through a local development server in the browser.

For example:

```text
http://127.0.0.1:5500/index.html
```

The exact port may differ depending on the development environment.

### Why a local server is required

The review system loads:

```text
reviews.json
```

using an AJAX request.

Opening `product.html` directly as a local `file://` page may prevent the
browser from loading the JSON file because of browser security restrictions.

Running the project through Live Server allows the JSON review data to load
correctly.

------------------------------------------------------------------------

## Technologies

-   HTML5
-   CSS3
-   JavaScript
-   jQuery
-   JSON
-   CSS Grid
-   Flexbox
-   Browser Local Storage
-   Google Fonts
-   Visual Studio Code
-   Live Server

------------------------------------------------------------------------

## Current Limitations

-   The Buy Now button is a demonstration control and does not process
    transactions.
-   Size and quantity selections are not connected to a shopping basket.
-   The Reader Poll stores responses locally rather than in a shared database.
-   Users can submit multiple poll responses within the same browser.
-   Customer reviews are loaded from a static local JSON dataset.
-   Several navigation items are placeholders rather than complete pages.
-   Social sharing controls primarily demonstrate interface design.
-   The project represents a front-end prototype rather than a complete
    e-commerce application.

------------------------------------------------------------------------

## Future Improvements

-   Add a shopping basket.
-   Connect quantity and size selections to purchasing logic.
-   Implement a backend for shared poll results.
-   Prevent duplicate poll submissions.
-   Store reviews in a database or API.
-   Allow users to submit new product reviews.
-   Add additional product pages.
-   Replace placeholder navigation links with functional pages.
-   Further improve accessibility and keyboard navigation.
-   Add automated front-end testing.
-   Further refine responsive behaviour for mobile devices.

------------------------------------------------------------------------

## Author

Sean Dixon
