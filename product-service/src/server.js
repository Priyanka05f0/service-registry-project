const express = require("express");
const axios = require("axios");

const app = express();

const SERVICE_NAME = "product-service";
const HOST = "product-service";
const PORT = 4001;

const REGISTRY = "http://service-registry:3000";

app.get("/products", (req, res) => {
    res.json([
        { id: 1, name: "Laptop" },
        { id: 2, name: "Mobile" }
    ]);
});

app.get("/health", (req, res) => {
    res.json({ status: "UP" });
});

// REGISTER
async function register() {
    await axios.post(`${REGISTRY}/registry/register`, {
        serviceName: SERVICE_NAME,
        host: HOST,
        port: PORT
    });
}

// HEARTBEAT
async function heartbeat() {
    await axios.post(`${REGISTRY}/registry/heartbeat`, {
        serviceName: SERVICE_NAME,
        host: HOST,
        port: PORT
    });
}

// DEREGISTER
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
    console.log("Product Service running on port", PORT);
    await register();
});