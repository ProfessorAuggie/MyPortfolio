const sharp = require("sharp");
const fs = require("fs");

const assetsDir = "./assets/images";
const outputDir = "./assets/images/optimized";

if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

fs.readdirSync(assetsDir).forEach((file) => {
  if (
    file.endsWith(".jpeg") ||
    file.endsWith(".jpg") ||
    file.endsWith(".png")
  ) {
    sharp(`${assetsDir}/${file}`)
      .resize(800)
      .jpeg({ quality: 80 })
      .toFile(`${outputDir}/${file}`, (err, info) => {
        if (err) {
          console.error(err);
        } else {
          console.log(`Image ${file} optimized`);
        }
      });
  }
});
