import Link from "next/link";



export default function not_found(){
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
