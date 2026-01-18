import { connectDatabase, createComments } from "../../../helper/mongodb";
async function handler(req, res) {
  // const pageId = req.query.itemsid;
  let client;
  try {
    client = await connectDatabase();
  } catch (error) {
    res.status(500).json({ message: "Connecting to the database failed!" });
    return;
  }
  if (req.method === "POST") {
    const { email, name, description, pageId } = req.body;

    const requestBody = { email, name, description, pageId };

    let result;
    try {
      result = await createComments(client, "comments", requestBody);
      requestBody._id = result.insertedId;
      res.status(201).json({ message: "Added comment.", comment: requestBody });
    } catch (error) {
      res.status(500).json({ message: "Inserting comment failed!" });
    }
  }
}
export default handler;
