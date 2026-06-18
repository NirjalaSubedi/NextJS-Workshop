import products from "@/lib/data";
import Image from "next/image";
import Link from "next/link";

export default function ProductsPage() {
    return (
        <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {products.map((product) => (
                        <div 
                            key={product.id} 
                            className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col"
                        >
                            <div className="relative w-full h-56 bg-gray-50 border-b border-gray-50">
                                <Image
                                    src={product.image}
                                    alt={product.name}
                                    fill
                                    className="object-contain p-6 mix-blend-multiply"
                                />
                            </div>

                            <div className="p-6 flex flex-col justify-between">
                                <div>
                                    <h2 className="text-xl font-bold text-gray-800 mb-2 line-clamp-1">
                                        {product.name}
                                    </h2>
                                    <p className="text-gray-500 text-sm line-clamp-2 mb-4">
                                        {product.description}
                                    </p>
                                </div>

                                <div className="flex items-center justify-between border-t pt-4 mt-2">
                                    <span className="text-xl font-extrabold text-gray-900">
                                        Rs. {product.price.toLocaleString()}
                                    </span>
                                    <Link 
                                        href={`/products/${product.id}`}
                                        className="px-4 py-2 bg-blue-500 text-white text-sm font-medium rounded-lg hover:bg-gray-800 transition-colors"
                                    >
                                        View Details
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}