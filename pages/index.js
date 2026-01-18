import axios from "axios";
import React, { useEffect, useState } from "react";
import Newitems from "../component/news/news-list";
import Navigationbar from "../component/navigation/mainNavigation";

function index() {
  const [data, setData] = useState();
  // const {news} = props
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get("/api/newsline");
        const data = response.data.comments;

        setData(data);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchData();
  }, []);

  console.log(data);
  return (
    <>
      <Newitems items={data} />
    </>
  );
}

export default index;
