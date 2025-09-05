require("dotenv").config();
const os = require("os");
const cluster = require("cluster");

const app = require("./app");
const { syncDB } = require("../app/models");
const config = require("./");

const PORT = config.PORT;

if (cluster.isMaster) {
  const cpus = os.cpus().length;
  console.log(`Master ${process.pid} is running`);

  syncDB()
    .then(() => {
      for (let i = 0; i < cpus; i++) {
        cluster.fork();
      }

      cluster.on("exit", (worker) => {
        console.log(`Worker ${worker.process.pid} died. Restarting...`);
        cluster.fork();
      });
      console.log(`🚀 Forking ${cpus} workers...`);
      console.log(`🚀 Server is running on port ${PORT}`);
      console.log("✅ Database synced successfully");
    })
    .catch((err) => {
      console.error("Failed to sync DB:", err);
      process.exit(1);
    });
} else {
  app.listen(PORT);
}
