const express = require("express");
const axios = require("axios");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Set your shop info
const SHOPIFY_STORE = "sandiebelle.myshopify.com";
const SHOPIFY_TOKEN = process.env.SHOPIFY_TOKEN;

// Only email is required
app.post("/create-customer", async (req, res) => {
  try {
    const email = req.body.email;

    if (!email) {
      return res.status(400).json({ error: "Email is required" });
    }

    const result = await axios({
      method: "post",
      url: `https://${SHOPIFY_STORE}/admin/api/2024-07/customers.json`,
      headers: {
        "X-Shopify-Access-Token": SHOPIFY_TOKEN,
        "Content-Type": "application/json"
      },
      data: {
        customer: {
          email: email,
          verified_email: true
        }
      }
    });

    res.status(200).send("OK");
  } catch (err) {
    res
      .status(500)
      .json({ error: err?.response?.data?.errors || err.message });
  }
});

app.listen(3000, () =>
  console.log("Server running on http://localhost:3000")
);
