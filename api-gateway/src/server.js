const express = require("express");
const axios = require("axios");

const app = express();

const REGISTRY = "http://service-registry:3000";

let productIndex = 0;
let pricingIndex = 0;

async function getService(serviceName) {
    const res = await axios.get(`${REGISTRY}/registry/services/${serviceName}`);
    return res.data;
}

app.get("/api/products", async (req, res) => {
    try {
        const services = await getService("product-service");

        const service = services[productIndex % services.length];
        productIndex++;

        const response = await axios.get(`http://${service.host}:${service.port}/products`);

        res.json(response.data);
    } catch (err) {
        res.status(500).send("Product Service unavailable");
    }
});

app.get("/api/pricing", async (req, res) => {
    try {
        const services = await getService("pricing-service");

        const service = services[pricingIndex % services.length];
        pricingIndex++;

        const response = await axios.get(`http://${service.host}:${service.port}/pricing`);

        res.json(response.data);
    } catch (err) {
        res.status(500).send("Pricing Service unavailable");
    }
});

app.listen(4000, () => {
    console.log("API Gateway running on port 4000");
});