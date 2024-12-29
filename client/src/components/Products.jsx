
const Products = ()=>{

    return(
        <div className="flex-1 p-4">
            <h1 className="text-2xl font-bold text-gray-800 mb-6">Ürünler</h1>
            <div className="grid grid-cols-1  md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 gap-6">
                {/* Example Product Card */}
                {[...Array(50)].map((_, index) => (
                    <div
                        key={index}
                        className="bg-white shadow-lg cursor-pointer rounded-lg overflow-hidden hover:shadow-xl transition-shadow"
                    >
                        <img src={`https://via.placeholder.com/150?text=Ürün+${index + 1}`} alt={`Ürün ${index + 1}`}
                             className="w-full h-40 object-cover"/>
                        <div className="p-4">
                            <h3 className="text-lg font-semibold text-gray-700">Ürün {index + 1}</h3>
                            <p className="text-sm text-gray-500">Kategori: Elektronik</p>
                            <p className="mt-2 text-pink-600 font-bold">₺{(100 + index * 10).toFixed(2)}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
};
export default Products;