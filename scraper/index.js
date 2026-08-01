const fs = require("fs");

const data = {
    generated: new Date().toISOString(),
    reviews: []
};

fs.mkdirSync("output", { recursive: true });

fs.writeFileSync(
    "output/reviews.json",
    JSON.stringify(data, null, 2)
);

console.log("reviews.json created");