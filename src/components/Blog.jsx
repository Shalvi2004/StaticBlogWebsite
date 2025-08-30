import React from "react";

const Blog = () => {
  // Blog data array
  const blogs = [
    {
      title: "The Healing Power of Nature",
      description: (
        <>
          I'm a dedicated{" "}
          <span className="font-semibold text-amber-700">culture critic</span>{" "}
          and blogger located in{" "}
          <span className="italic">San Francisco, California.</span>
        </>
      ),
      img: "./public/Nature.jpg",
      extraClass: "" // no extra margin
    },
    {
      title: "Exploring the Wild",
      description: (
        <>
          Adventures in{" "}
          <span className="font-semibold text-green-700">remote places</span>{" "}
          discovering peace and beauty in{" "}
          <span className="italic">untouched landscapes.</span>
        </>
      ),
      img: "./public/Nature.jpg",
      extraClass: "mt-20" // slightly lower
    },
    {
      title: "Living with Nature",
      description: (
        <>
          Finding <span className="font-semibold text-blue-700">balance</span>{" "}
          in everyday life through connection with
          <span className="italic"> nature’s rhythms.</span>
        </>
      ),
      img: "./public/Nature.jpg",
      extraClass: "" // no extra margin
    }
  ];

  return (
    <div className="w-full min-h-screen">
      {/* Heading */}
      <div className="flex items-center justify-center">
        <a className="text-4xl font-bold mt-11 rounded-3xl bg-[#ff936f] py-2 px-6">
          Popular Blog
        </a>
      </div>

      {/* Blog Cards */}
      <div className="h-screen w-screen flex items-center justify-center">
        <div className="flex gap-20">
          {blogs.map((blog, index) => (
            <div
              key={index}
              className={`h-[500px] w-[250px] bg-white p-4 shadow-lg rounded-xl flex flex-col justify-between ${blog.extraClass}`}
            >
              {/* Top Section */}
              <div>
                <img
                  className="w-full h-[200px] object-cover rounded-lg"
                  src={blog.img}
                  alt={blog.title}
                />
                <h1 className="mt-3 font-bold text-lg">{blog.title}</h1>
                <p className="mt-4 text-sm">{blog.description}</p>
              </div>

              {/* Button at Bottom */}
              <div className="mt-4 flex justify-center">
                <button className="bg-[#ff936f] hover:bg-[#ff7c4f] text-white px-4 py-2 rounded-lg font-medium transition duration-300">
                  Read More
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Blog;
