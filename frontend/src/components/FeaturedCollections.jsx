const FeaturedCollections = () => {
  const collections = [
    {
      title: "New Arrivals",
      image:
        "https://images.unsplash.com/photo-1483985988355-763728e1935b",
    },
    {
      title: "Summer Edit",
      image:
        "https://images.unsplash.com/photo-1529139574466-a303027c1d8b",
    },
    {
      title: "Luxury Essentials",
      image:
        "https://images.unsplash.com/photo-1495385794356-15371f348c31",
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-8">

        <h2 className="text-4xl font-bold text-center mb-12">
          Featured Collections
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {collections.map((item, index) => (
            <div
              key={index}
              className="relative overflow-hidden rounded-3xl group cursor-pointer"
            >
              <img
                src={item.image}
                alt={item.title}
                className="h-[500px] w-full object-cover group-hover:scale-110 transition duration-500"
              />

              <div className="absolute inset-0 bg-black/30 flex items-end p-6">
                <h3 className="text-white text-2xl font-bold">
                  {item.title}
                </h3>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default FeaturedCollections;