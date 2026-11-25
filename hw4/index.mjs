import express from "express";
import fetch from "node-fetch";
import Quote from "inspirational-quotes";

const app = express();
app.set("view engine", "ejs");
app.use(express.static("public"));

app.get("/", (req, res) => {
  let quote = Quote.getQuote();
  res.render("index", { title: "Home", quote: quote });
});

app.get("/threats", (req, res) => {
  res.render("threats", { title: "Threats" });
});

app.get("/protection", (req, res) => {
  res.render("protection", { title: "Protection" });
});

app.get("/careers", (req, res) => {
  res.render("careers", { title: "Careers" });
});

app.get("/live", async (req, res) => {
  let cves = null;
  try {
    let end = new Date();
    let start = new Date();
    start.setDate(start.getDate() - 7);
    let url = "https://services.nvd.nist.gov/rest/json/cves/2.0?pubStartDate=" + start.toISOString().slice(0, -1) + "&pubEndDate=" + end.toISOString().slice(0, -1) + "&resultsPerPage=5";
    let response = await fetch(url);
    let data = await response.json();
    if (data.vulnerabilities) {
      cves = [];
      for (let v of data.vulnerabilities) {
        let desc = "";
        for (let d of v.cve.descriptions) {
          if (d.lang === "en") {
            desc = d.value;
          }
        }
        cves.push({ id: v.cve.id, desc: desc });
      }
    }
  } catch (e) {
    cves = null;
  }
  res.render("live", { title: "Live Attacks", cves: cves });
});

app.listen(process.env.PORT || 3000);
