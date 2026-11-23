import express from 'express';
import fetch from 'node-fetch';
const planets = (await import('npm-solarsystem')).default;
const app = express();

app.set("view engine", "ejs");
app.use(express.static("public"));

app.get('/', async (req, res) => {
  let image = "https://solarsystem.nasa.gov/system/stellar_items/image_files/4_earth.jpg";
  try {
    let apiKey = "7756a1e81f817c186cf57294e1c19b37b49c54b8f34e7c499ee0ce5cd86cd16e";
    let url = `https://api.unsplash.com/photos/random/?client_id=${apiKey}&featured=true&query=solar-system`;
    let response = await fetch(url);
    let data = await response.json();
    image = data.urls.full;
  } catch (error) {
    console.error(error);
  }
  res.render("index", { "image": image });
});

app.get('/planet', (req, res) => {
  let planetName = req.query.planetName;
  let planetInfo = planets[`get${planetName}`]();
  if (planetName == "Mars") {
    planetInfo.image = "https://upload.wikimedia.org/wikipedia/commons/0/02/OSIRIS_Mars_true_color.jpg";
  }
  if (planetName == "Jupiter") {
    planetInfo.image = "https://upload.wikimedia.org/wikipedia/commons/2/2b/Jupiter_and_its_shrunken_Great_Red_Spot.jpg";
  }
  if (planetName == "Uranus") {
    planetInfo.image = "https://upload.wikimedia.org/wikipedia/commons/3/3d/Uranus2.jpg";
  }
  res.render('planet', { planetInfo, planetName });
});

app.get('/nasa', async (req, res) => {
  try {
    let url = "https://api.nasa.gov/planetary/apod?api_key=DEMO_KEY";
    let response = await fetch(url);
    let data = await response.json();
    if (data.title) {
      res.render("nasa", { apod: data });
    } else {
      res.render("nasa", { apod: null });
    }
  } catch (error) {
    console.error(error);
    res.render("nasa", { apod: null });
  }
});

app.listen(process.env.PORT || 3000, () => {
  console.log('server started');
});
