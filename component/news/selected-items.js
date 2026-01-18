import axios from "axios";
import Comments from "./comments";
import { useRouter } from "next/router";
function Selecteditems({ data }) {
  const router = useRouter();
  const pageId = router.query;
  async function handleStore({ email, name, text }) {
    try {
      const data = {
        email: email,
        name: name,
        description: text,
        pageId,
      };

      const response = await axios.post("/api/comment", data);
      console.log("Response:", response.data);
    } catch (error) {
      console.error("Error:", error);
    }
  }

  return (
    <div>
      {data.map((item) => (
        <div>
          <ul>
            <li key={item._id}> {item.title}</li>
          </ul>
          <Comments onAddComment={handleStore} />
        </div>
      ))}
    </div>
  );
}

export default Selecteditems;
