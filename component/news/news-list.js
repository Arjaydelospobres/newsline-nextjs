import React from "react";
import Button from "../Ui/buttons";

function Newlist(props) {
  const { items } = props;

  return (
    <div className="bg-gray-100">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl py-16 sm:py-24 lg:max-w-none lg:py-32">
          <h2 className="text-2xl font-bold text-gray-900">Collections</h2>

          {items ? (
            <div className="mt-6  lg:grid lg:grid-cols-3 lg:gap-x-6 lg:space-y-0">
              {items.map((item) => (
                <div key={item._id} className=" group relative">
                  <div className="aspect-h-1 aspect-w-1 w-full overflow-hidden rounded-md bg-gray-200 lg:aspect-none group-hover:opacity-75 lg:h-80">
                    <img
                      src={item.image}
                      alt={item.image}
                      className="h-full w-full object-cover object-center"
                    />
                  </div>
                  <h3 className="mt-6 text-sm text-gray-500">
                    {/* <a href="#"> */}
                    <span className="absolute inset-0" />
                    {item.title}
                    {/* </a> */}
                  </h3>
                  <p className="text-base font-semibold text-gray-900">
                    {item.description}
                  </p>
                  <p className=" text-base font-semibold text-gray-900">
                    {item.date}
                  </p>
                  <Button
                    link={`/${item._id}`}
                    // type="submit"
                    className="flex items-center justify-center rounded-md border border-transparent bg-indigo-600 px-8 py-3 text-base font-medium text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
                  >
                    Add to bag
                  </Button>
                  <p className=" mt-6 text-base font-semibold text-gray-900" />
                </div>
              ))}
            </div>
          ) : (
            <h1 className="text-3xl font-bold underline">Hello world!</h1>
          )}
        </div>
      </div>
    </div>
  );
}

export default Newlist;
