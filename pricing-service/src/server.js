const express = require("express");
const axios = require("axios");

const app = express();

const SERVICE_NAME = "pricing-service";
const HOST = "pricing-service";
const PORT = 4002;

const REGISTRY = "http://service-registry:3000";

app.get("/pricing", (req, res) => {
    res.json({
        productId: 1,
        price: 50000
    });
});

app.get("/health", (req, res) => {
    res.json({ status: "UP" });
});

async function register() {
    await axios.post(`${REGISTRY}/registry/register`, {
        serviceName: SERVICE_NAME,
        host: HOST,
        port: PORT
    });
}

async function heartbeat() {
    await axios.post(`${REGISTRY}/registry/heartbeat`, {
        serviceName: SERVICE_NAME,
        host: HOST,
        port: PORT
    });
}

async function deregister() {
    await axios.post(`${REGISTRY}/registry/deregister`, {
        serviceName: SERVICE_NAME,
        host: HOST,
        port: PORT
    });
}

setInterval(heartbeat, 10000);

process.on("SIGINT", async () => {
    await deregister();
    process.exit();
});

app.listen(PORT, async () => {
    console.log("Pricing Service running on port", PORT);
    await register();
});