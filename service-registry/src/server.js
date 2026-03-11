const express = require("express");

const app = express();
app.use(express.json());

const services = {};

const HEARTBEAT_TIMEOUT = 30000; // 30 seconds

// REGISTER SERVICE
app.post("/registry/register", (req, res) => {
    const { serviceName, host, port } = req.body;

    if (!services[serviceName]) {
        services[serviceName] = [];
    }

    services[serviceName].push({
        host,
        port,
        lastHeartbeat: Date.now()
    });

    res.json({ status: "registered" });
});

// DEREGISTER SERVICE
app.post("/registry/deregister", (req, res) => {
    const { serviceName, host, port } = req.body;

    if (services[serviceName]) {
        services[serviceName] = services[serviceName].filter(
            s => !(s.host === host && s.port === port)
        );
    }

    res.json({ status: "deregistered" });
});

// HEARTBEAT
app.post("/registry/heartbeat", (req, res) => {
    const { serviceName, host, port } = req.body;

    if (services[serviceName]) {
        services[serviceName].forEach(service => {
            if (service.host === host && service.port === port) {
                service.lastHeartbeat = Date.now();
            }
        });
    }

    res.json({ status: "heartbeat_received" });
});

// GET HEALTHY INSTANCES
app.get("/registry/services/:serviceName", (req, res) => {
    const serviceName = req.params.serviceName;

    const now = Date.now();

    const healthy = (services[serviceName] || []).filter(
        s => now - s.lastHeartbeat < HEARTBEAT_TIMEOUT
    );

    res.json(healthy);
});

// CLEANUP DEAD SERVICES
setInterval(() => {
    const now = Date.now();

    Object.keys(services).forEach(serviceName => {
        services[serviceName] = services[serviceName].filter(
            s => now - s.lastHeartbeat < HEARTBEAT_TIMEOUT
        );
    });
}, 10000);

app.listen(3000, () => {
    console.log("Service Registry running on port 3000");
});