
// Outfit Collection

const outfits = {

    college: [

        {
            top: "White T-Shirt",
            bottom: "Blue Jeans",
            shoes: "White Sneakers"
        },

        {
            top: "Black Shirt",
            bottom: "Black Jeans",
            shoes: "Black Sneakers"
        },

        {
            top: "Casual Hoodie",
            bottom: "Grey Jeans",
            shoes: "Sports Shoes"
        }

    ],

    party: [

        {
            top: "Black Party Shirt",
            bottom: "Formal Trousers",
            shoes: "Formal Shoes"
        },

        {
            top: "White Shirt",
            bottom: "Black Jeans",
            shoes: "Black Boots"
        },

        {
            top: "Stylish Jacket",
            bottom: "Slim Fit Trousers",
            shoes: "Leather Shoes"
        }

    ],

    casual: [

        {
            top: "Printed T-Shirt",
            bottom: "Blue Jeans",
            shoes: "Sneakers"
        },

        {
            top: "Oversized T-Shirt",
            bottom: "Cargo Pants",
            shoes: "Sports Shoes"
        },

        {
            top: "Casual Sweatshirt",
            bottom: "Joggers",
            shoes: "Running Shoes"
        }

    ],

    traditional: [

        {
            top: "White Kurta",
            bottom: "White Pajama",
            shoes: "Traditional Mojari"
        },

        {
            top: "Black Kurta",
            bottom: "Cream Pajama",
            shoes: "Brown Mojari"
        },

        {
            top: "Printed Kurta",
            bottom: "White Churidar",
            shoes: "Traditional Sandals"
        }

    ]

};


// Generate Outfit Function

function generateOutfit() {

    // Get selected occasion

    let occasion = document.getElementById("occasion").value;

    // Check selection

    if (occasion === "") {

        alert("Please select an occasion!");

        return;
    }

    // Get outfit list

    let outfitList = outfits[occasion];

    // Generate random index

    let randomIndex = Math.floor(Math.random() * outfitList.length);

    // Select random outfit

    let selectedOutfit = outfitList[randomIndex];

    // Display outfit details

    document.getElementById("topwear").innerText =
        selectedOutfit.top;

    document.getElementById("bottomwear").innerText =
        selectedOutfit.bottom;

    document.getElementById("footwear").innerText =
        selectedOutfit.shoes;

    // Display message

    document.getElementById("message").innerText =
        "Your outfit is ready! Have a great day.";

    // Show result

    document.getElementById("result").style.display = "block";

}


// Reset Function

function resetOutfit() {

    document.getElementById("occasion").value = "";

    document.getElementById("topwear").innerText = "";

    document.getElementById("bottomwear").innerText = "";

    document.getElementById("footwear").innerText = "";

    document.getElementById("message").innerText = "";

    document.getElementById("result").style.display = "none";

}
