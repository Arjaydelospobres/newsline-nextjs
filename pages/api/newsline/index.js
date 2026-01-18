import { connectDatabase, getAllDocuments } from "../../../helper/mongodb";
async function handler(req, res) {
  let client;
  try {
    client = await connectDatabase();
  } catch (error) {
    res.status(500).json({ message: "Connecting to the database failed!" });
    return;
  }
  if (req.method === "GET") {
    try {
      const documents = await getAllDocuments(
        client,
        "newsline",
        {},
        {
          _id: -1,
        }
      );
      res.status(200).json({ comments: documents });
    } catch (error) {
      res.status(500).json({ message: "Getting comments failed." });
    }

    res.status(200).json({ message: "client" });
  }
}
export default handler;
