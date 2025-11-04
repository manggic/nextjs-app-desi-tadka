"use client";

import Image from "next/image";
import { Phone } from "lucide-react";

export default function Home() {
  const phone = "+91 98765 43210";

const foods = [
  {
    name: "Roti",
    img: "https://www.simplyrecipes.com/thmb/BT5OIW2npo7Bp14esGbgIufwBug=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/Simply-Recipes-Roti-LEAD-5-1e45f1b81ea4420f9de938d1c41e073a.jpg",
  },
  {
    name: "Sabji",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTPuC62ox2xwSdsJTz7WjhbPQwJCeUp5Ypcdg&s",
  },
  {
    name: "Daal",
    img: "https://untoldrecipesbynosheen.com/wp-content/uploads/2020/08/hyderabadi-daal-featured.jpg",
  },
  {
    name: "Chawal",
    img: "https://c8.alamy.com/comp/F3GBKT/indian-cuisine-boil-basmati-rice-bhath-chaval-oryza-sativa-served-F3GBKT.jpg",
  },
  {
    name: "Butter Chicken",
    img: "https://www.indianhealthyrecipes.com/wp-content/uploads/2023/04/butter-chicken-recipe.jpg",
  },
  {
    name: "Fish Curry",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ3j8fuLmfmK4kG2pFsSORsjja4GLlFhE9Isw&s",
  },
];



  return (
    <main className="min-h-screen bg-gradient-to-b from-orange-50 to-yellow-50 text-gray-800">
      {/* Header */}
      <header className="flex justify-between items-center px-8 py-5 shadow-sm bg-white sticky top-0 z-10">
        <h1 className="text-2xl font-bold text-orange-600">🍽️ Desi Tadka</h1>
        <a
          href={`tel:${phone}`}
          className="flex items-center gap-2 bg-orange-500 text-white px-4 py-2 rounded-full hover:bg-orange-600 transition"
        >
          <Phone size={18} />
          Call to Order
        </a>
      </header>

      {/* Hero Section */}
      <section className="text-center py-20 px-4">
        <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">
          Freshly Cooked Meals Delivered Hot 🔥
        </h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-6">
          Enjoy home-style Roti, Sabji, Daal, Chawal, Non-Veg specials and much more.  
          Order by calling us — we’ll bring the taste of home right to you.
        </p>
        <a
          href={`tel:${phone}`}
          className="bg-orange-500 text-white px-6 py-3 rounded-full text-lg font-semibold hover:bg-orange-600 transition"
        >
          📞 Call Now: {phone}
        </a>
      </section>

      {/* Food Menu Grid */}
      {/* Food Menu Grid */}
<section className="px-6 md:px-12 py-16 bg-white">
  <h3 className="text-3xl font-bold text-center mb-10 text-gray-900">
    🍛 Our Delicious Menu
  </h3>

  <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3">
    {foods.map((item) => (
      <div
        key={item.name}
        className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100"
      >
        {/* Image container with aspect ratio */}
        <div className="relative w-full aspect-[4/3] overflow-hidden">
          <Image
            src={item.img}
            alt={item.name}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover group-hover:scale-105 transition-transform duration-500 ease-in-out"
          />
        </div>

        {/* Food details */}
        <div className="p-5 text-center">
          <h4 className="text-xl font-semibold text-gray-800 mb-2 group-hover:text-orange-600 transition">
            {item.name}
          </h4>
          <p className="text-gray-500 text-sm">
            Freshly prepared with authentic Indian taste.
          </p>
        </div>
      </div>
    ))}
  </div>
</section>


      {/* Call to Action */}
      <section className="bg-orange-100 text-center py-12 px-4">
        <h3 className="text-2xl font-bold mb-3">Hungry? Let’s Serve You!</h3>
        <p className="text-gray-600 mb-6">
          Call us now to place your order and enjoy fresh homemade meals.
        </p>
        <a
          href={`tel:${phone}`}
          className="bg-orange-500 text-white px-8 py-3 rounded-full text-lg font-semibold hover:bg-orange-600 transition"
        >
          ☎️ Call {phone}
        </a>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-6 text-center mt-10">
        <p>© {new Date().getFullYear()} Desi Tadka | All Rights Reserved.</p>
      </footer>
    </main>
  );
}
