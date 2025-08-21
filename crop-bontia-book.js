const sharp = require("sharp");
const fs = require("fs");

// SETTINGS

const CROP_DIR_NAME = "cropped";

const omittedFileNames = [".DS_Store", CROP_DIR_NAME];

const allBookSettings = {
  travelType: {
    titlePage: { left: 1055, top: 220, width: 1729, height: 1672 },
    standardPage: { left: 151, top: 200, width: 3541, height: 1711 },
  },
  a4Type: {
    titlePage: { left: 1156, top: 101, width: 1526, height: 1914 },
    standardPage: { left: 406, top: 99, width: 3032, height: 1913 },
  },
  familyType: {
    titlePage: { left: 1051, top: 378, width: 1740, height: 1357 },
    standardPage: { left: 149, top: 367, width: 3541, height: 1375 },
  },
};

// CHANGE THIS SETTINGS TO RUN FOR SPECIFIC BOOK -----------------------------------------------------------------
const BOOK_SCREENS_PATH = "/Users/karel.zibar/Pictures/Books/Svatba";

const settings = allBookSettings.a4Type;
// --------------------------------------------------------------------------------------------------------------

fs.readdir(BOOK_SCREENS_PATH, (err, files) => {
  files
    .filter((fileName) => !omittedFileNames.includes(fileName))
    .forEach((file, index, self) => {
      if (index === 0 || index === self.length - 1) {
        // crop title page
        extract(file, settings.titlePage);
      } else {
        extract(file, settings.standardPage);
      }
    });
});

const extract = (file, cropping) => {
  const croppedDir = `${BOOK_SCREENS_PATH}/${CROP_DIR_NAME}`;

  if (!fs.existsSync(croppedDir)) {
    fs.mkdirSync(croppedDir);
  }

  console.log(">> extracting: ", file);

  sharp(`${BOOK_SCREENS_PATH}/${file}`)
    .extract(cropping)
    .toFile(`${croppedDir}/${file}`, function (err) {
      if (err) console.log(err);
    });
};
