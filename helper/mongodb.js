import { MongoClient } from "mongodb";

const dbName = "kckatering";
export async function connectDatabase() {
  const client = await MongoClient.connect(
    // `mongodb+srv://Arjay23:LupuYCIGk9Du5P5K@kckatering.hltumay.mongodb.net/?retryWrites=true&w=majority&appName=KCKatering`
    `mongodb+srv://Arjay2233:WF0gAv6TDfC6FP5N@kckatering.hltumay.mongodb.net/${dbName}?retryWrites=true&w=majority`
  );

  return client;
}
// let data

export async function getAllDocuments(client, collection, data, sort) {
  const db = client.db();
  // const objectId = new ObjectId(data);
  const documents = await db
    .collection(collection)
    .find(data)
    .sort(sort)
    .toArray();

  return documents;
}

export async function createComments(client, collection, document) {
  const db = client.db();
  const result = await db.collection(collection).insertOne(document);

  return result;
}
