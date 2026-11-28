import ampq, { type Channel } from "amqplib";

export enum SimpleQueueType {
  Durable,
  Transient,
}
export async function declareAndBind(
  conn: ampq.ChannelModel,
  exchange: string,
  queueName: string,
  key: string,
  queueType: SimpleQueueType,
): Promise<[Channel, ampq.Replies.AssertQueue]> {
  const chan = await conn.createChannel();

  const queue = await chan.assertQueue(queueName, {
    durable: queueType === SimpleQueueType.Durable,
    autoDelete: queueType === SimpleQueueType.Transient,
    exclusive: queueType === SimpleQueueType.Transient,
  });

  await chan.bindQueue(queue.queue, exchange, key);
  return [chan, queue];
}
