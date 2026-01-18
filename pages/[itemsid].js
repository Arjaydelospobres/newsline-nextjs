import React from "react";
import { ObjectId } from "mongodb";

import { connectDatabase, getAllDocuments } from "../helper/mongodb";
import Selecteditems from "../component/news/selected-items";

function Itemsid({ selected }) {
  return (
    <div>
      <Selecteditems data={selected} />
    </div>
  );
}
export async function getServerSideProps(context) {
  const { params } = context;
  const client = await connectDatabase();
  const itemsID = params.itemsid;
  const objectId = new ObjectId(itemsID);
  const filteredId = await getAllDocuments(
    client,
    "newsline",
    { _id: objectId },
    {
      _id: -1,
    }
  );
  console.log("asdasdas", filteredId);

  // const dataId = itemsID == filteredId;
  if (!filteredId) {
    return { notFound: true };
  }
  return {
    props: {
      selected: JSON.parse(JSON.stringify(filteredId)),
    },
    // revalidate: 10,
  };
}

export default Itemsid;
