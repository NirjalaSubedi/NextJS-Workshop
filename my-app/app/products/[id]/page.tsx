import products from "@/lib/data";
import Image from "next/image";
import Link from "next/link";

interface PageProps {
    params: Promise<{ id: string }>;
}

export default async function ProductDetailPage({ params }: PageProps) {
    const { id } = await params;
    const product = products.find((p) => p.id === parseInt(id));

    if (!product) {
        return (
            <div className="flex flex-col items-center justify-center h-screen bg-gray-50">
                <h2 className="text-2xl font-bold text-gray-800 mb-2">Product Not Found</h2>
                <p className="text-gray-500 mb-4">The item you are looking for does not exist.</p>
                <Link href="/products" className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition">
                    Back to Products
                </Link>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
            <div className="max-w-4xl w-full bg-white rounded-2xl shadow-md overflow-hidden p-6 md:p-8 grid md:grid-cols-2 gap-8 items-center">
                
                <div className="relative w-full h-80 bg-gray-100 rounded-xl overflow-hidden shadow-inner">
                    <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        className="object-contain p-4 mix-blend-multiply"
                        priority
                    />
                </div>

                <div className="flex flex-col justify-between h-full py-2">
                    <div>
                        <Link href="/products" className="text-sm text-blue-600 hover:underline mb-4 inline-block">
                            ← Back to all products
                        </Link>
                        <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4 tracking-tight">
                            {product.name}
                        </h1>
                        <p className="text-gray-600 leading-relaxed mb-6">
                            {product.description}
                        </p>
                    </div>

                    <div className="border-t pt-4 flex items-center justify-between">
                        <div>
                            <span className="text-sm text-gray-500 block">Price</span>
                            <span className="text-3xl font-black text-gray-900">
                                Rs. {product.price.toLocaleString()}
                            </span>
                        </div>
                        <button className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-xl shadow-lg shadow-blue-200 hover:bg-blue-700 hover:shadow-none transition-all duration-200">
                            Buy Now
                        </button>
                    </div>
                </div>

            </div>
        </div>
    );
}