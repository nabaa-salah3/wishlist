import { useState, useEffect } from "react";

export default function Wishlist() {
  const [wishlist, setWishlist] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState({ name: "", desc: "", price: "", img: "", stock: true });
  const [theme, setTheme] = useState("light");

 
  useEffect(() => {
    document.documentElement.classList.remove("light", "dark");
    document.documentElement.classList.add(theme);
  }, [theme]);


  const addItem = () => {
    if (!formData.name || !formData.img || parseFloat(formData.price) <= 0) return;

    setWishlist([
      ...wishlist,
      { id: Date.now(), ...formData, price: parseFloat(formData.price) },
    ]);

    setFormData({ name: "", desc: "", price: "", img: "", stock: true });
    setIsOpen(false);
  };


  const removeItem = (id) => {
    setWishlist(wishlist.filter((item) => item.id !== id));
  };


  const clearAll = () => setWishlist([]);


  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setFormData({ ...formData, img: url });
    }
  };

  return (
    <div 
     className={`min-h-screen transition-colors w-full 
     ${theme === "light" ? "bg-gradient-to-r from-pink-500/40 via-[#f8bbd0]  via-[#f48fb1] via-[#ce93d8]  to-[#be68c8]  text-[#9c27b0]" : 
     "bg-gradient-to-br from-[#250e2c]  via-[#4a148c] via-[#5317a6]  to-[#9c27b0] text-[#f8bbd0]"}`}>
      
      <header className={`flex justify-between items-center mb-6  w-full h-10  p-7 backdrop-blure-md rounded-lg
        ${theme === "light" ? " bg-white/30 text-[#9c27b0]" : " bg-black/30  text-[#f8bbd0]"}`}>
        <h1 className="text-2xl font-bold " title="Logo">Wishlist</h1>
        <div className="flex gap-2">
          <button
            className="px-3 py-1  text-whit  "
            onClick={() => setTheme(theme === "light" ? "dark" : "light")}
          title="Change Theme">
            {theme === "light" ? "🌛" : "🌞"}
          </button>
          <button
            className="px-2 py-1 rounded-lg border-2 border-pink-500 text-pink-400 hover:bg-pink-500 
             text-white 
            action:bg-pink-500 transition-colors duration-300"
            onClick={clearAll}
           title="Clear All">
            Clear All
          </button>
          <button
            className="px-3 py-1 rounded-lg border-2 border-purple-500 text-purple-400 hover:bg-purple-500 
             text-white 
            action:bg-purple-500 transition-colors duration-300"
            onClick={() => setIsOpen(true)}
          title="Add Item">
            Add Item
          </button>
        </div>
      </header>

   
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6 p-5">
        {wishlist.length === 0 ? (<p>No items in wishlist yet </p>
        ) : (
        wishlist.map((item) => (
          <div
            key={item.id}
            className={`rounded-xl shadow-3xl overflow-hidden transform 
              hover:scale:105 transition-all duration-300
              ${theme === "light" ? " bg-white/30 text-[#9c27b0]" : " bg-black/30  text-[#f8bbd0]"}`}
          >
            <img
              src={item.img}
              alt={item.name}
              className="w-[95%] h-50 object-cover rounded-lg mx-auto mt-2 "
            title="Image Item"/>
            <div className="p-4">
              <h2 className="text-lg font-bold "  title="Name Item">
                {item.name}
              </h2>
              <p className="text-sm "  title="Description Item">{item.desc}</p>
              <p className="mt-2 font-semibold text-pink-800 dark:text-pink-500"title="Price item">
                ${item.price}
              </p>
              <p
                className={`mt-1 text-sm ${
                  item.stock ? "text-green-500" : "text-red-500"
                }`}
               title="Is item in stock?">
                {item.stock ? "In Stock" : "Out of Stock"}
              </p>

          {item.stock ? 
            <button className="px-2 py-1 mr-1 rounded-lg  border-2 border-purple-700 text-purple-700   hover:bg-purple-700 hover:text-white
            active:bg-purple-700 transition-colors duration-300
            active:text-white "
            title="Add to cart">
               Add to cart </button>
            
            :   <button className="px-2 py-1 mr-1  rounded-lg  border-2 border-pink-800 text-pink-800   hover:bg-pink-800 hover:text-white
            active:bg-pink-800 transition-colors duration-300
            active:text-white " 
            title="Contact us ">
            
               Contact us </button>
            }
              <button
                className="mt-3 px-3 py-1  rounded-lg hover:bg-pink-300"
                onClick={() => removeItem(item.id)}
              title=" Remove item ">
               ❌
              </button>
            </div>
          
          </div>
        ))
        )
      }
        
      </div>

      {isOpen && (
        <div className="fixed inset-0 flex gap-4 items-center justify-center bg-black/50">
          <div className={` p-6 rounded-xl w-80
     ${theme === "light" ? "bg-gradient-to-br from-[#f8bbd0]  via-[#f48fb1] via-pink-400 to-[#be68c8]  text-purple-800" : 
     "bg-gradient-to-br from-[#250e2c]  via-[#4a148c] via-[#5317a6]  to-[#9c27b0] text-[#f8bbd0]"}`}>
            <h2 className="text-xl font-bold mb-4"  title="Add New Item">
              Add New Item
            </h2>
            <input type="text"
              placeholder="Name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full mb-2 p-2 border rounded"
            title="Enter name of item "/>
            <input
              type="text"
              placeholder="Description"
              value={formData.desc}
              onChange={(e) => setFormData({ ...formData, desc: e.target.value })}
              className="w-full mb-2 p-2 border rounded"
            title="Enter description of item "/>
            <input
              type="number"
              placeholder="Price"
              value={formData.price}
              onChange={(e) => setFormData({ ...formData, price: e.target.value })}
              className="w-full mb-2 p-2 border rounded"
            title="Enter Price of item "/>
            <input
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              className={`w-full mb-2 p-2 border rounded 
     ${theme === "light" ? "  text-purple-800" : 
     " text-[#f8bbd0]"}`}
             title="Enter image of item "/>
            {formData.img && (
              <img
                src={formData.img}
                alt="preview"
                className="w-24 h-24 object-cover mb-2 rounded"
               title="image of item  "/>
            )}
            <label className="flex items-center gap-2 text-sm " title="Is item in stock? ">
              <input
                type="checkbox"
                checked={formData.stock}
                onChange={(e) => setFormData({ ...formData, stock: e.target.checked })}
               title="Is item in stock? "/>
              In Stock
            </label>
            <div className="flex justify-between gap-2 mt-2">
              <button
                className="px-3 py-1  rounded-lg hover:bg-red-300 "
                onClick={() => setIsOpen(false)}
              title="Cancel adding ">
               ❌
              </button>
              <button
                className="px-3 py-1  rounded-lg hover:bg-green-300"
                onClick={addItem}
              title="Add item ">
               ➕
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}