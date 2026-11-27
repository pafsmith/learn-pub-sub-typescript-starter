import ampq from "amqplib";
import { publishJSON } from "../internal/pubsub/publish.js";
import { ExchangePerilDirect, PauseKey } from "../internal/routing/routing.js";
import type { PlayingState } from "../internal/gamelogic/gamestate.js";

async function main() {
  console.log("Starting Peril server...");
  const rabbitConnString = "amqp://guest:guest@localhost:5672/";
  const conn = await ampq.connect(rabbitConnString);
  console.log("Peril game server connected to RabbitMQ!");

  const confirmChannel = await conn.createConfirmChannel();

  const state: PlayingState = {
    isPaused: true,
  };
  await publishJSON(confirmChannel, ExchangePerilDirect, PauseKey, state);

  ["SIGINT", "SIGTERM"].forEach((signal) => {
    process.on(signal, async () => {
      try {
        await conn.close();
        console.log("RabbitMQ connection closed.");
      } catch (err) {
        console.error("Error closing RabbitMQ connection", err);
      } finally {
        process.exit(0);
      }
    });
  });
}

main().catch((err) => {
  console.error("Fatal error:", err);
  process.exit(1);
});
