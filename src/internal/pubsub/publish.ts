import type { ConfirmChannel } from "amqplib";

async function publishJSON<T>(
  ch: ConfirmChannel,
  exhange: string,
  routingKey: string,
  value: T,
): Promise<void> {
  const content = Buffer.from(JSON.stringify(value));

  ch.publish(exhange, routingKey, content, {
    contentType: "application/json",
  });
}

export { publishJSON };
