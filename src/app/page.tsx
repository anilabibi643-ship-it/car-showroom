export default function Home() {
  return (
    <div className="max-w-7xl mx-auto p-6">
      {/* Banner Section */}
      <div className="relative mb-12">
        <img
          src="/car.jpg"
          alt="Luxury Car Showroom"
          className="w-full h-[450px] object-cover rounded-2xl shadow-lg"
        />

        {/* Text on Banner */}
        <div className="absolute top-1/3 left-12 bg-black bg-opacity-50 p-6 rounded-xl">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
            Drive Your Dream Car
          </h1>
          <p className="text-gray-200 text-lg mb-6 max-w-xl">
            Explore our exclusive collection of luxury and sports cars. 
            Find the perfect ride that matches your style and personality.
          </p>
          <button className="bg-red-600 text-white px-8 py-4 rounded-lg shadow hover:bg-red-700 text-lg">
            Explore Cars
          </button>
        </div>
      </div>

      {/* Featured Cars Section */}
      <h2 className="text-3xl font-bold text-center mb-8">Featured Cars</h2>
      <div className="space-y-8">
        {/* Car 1 */}
        <div className="flex flex-col md:flex-row items-center bg-white rounded-xl shadow-lg p-6">
          <img
            src="/car.jpg"
            alt="Car 1"
            className="w-[350px] h-[220px] object-cover rounded-lg mb-4 md:mb-0 md:mr-6"
          />
          <div>
            <h3 className="text-2xl font-semibold mb-2">Lamborghini Aventador</h3>
            <p className="text-gray-700 mb-2 text-lg">$400,000</p>
            <p className="text-gray-600 mb-4">
              The Aventador combines luxury, power, and iconic design. 
              Perfect for those who demand performance and style.
            </p>
            <button className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700">
              View Details
            </button>
          </div>
        </div>

        {/* Car 2 */}
        <div className="flex flex-col md:flex-row items-center bg-white rounded-xl shadow-lg p-6">
          <img
            src="/car.jpg"
            alt="Car 2"
            className="w-[350px] h-[220px] object-cover rounded-lg mb-4 md:mb-0 md:mr-6"
          />
          <div>
            <h3 className="text-2xl font-semibold mb-2">Ferrari SF90</h3>
            <p className="text-gray-700 mb-2 text-lg">$500,000</p>
            <p className="text-gray-600 mb-4">
              Ferrari SF90 offers cutting-edge technology with unmatched speed. 
              A true masterpiece for sports car enthusiasts.
            </p>
            <button className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700">
              View Details
            </button>
          </div>
        </div>

        {/* Car 3 */}
        <div className="flex flex-col md:flex-row items-center bg-white rounded-xl shadow-lg p-6">
          <img
            src="/car.jpg"
            alt="Car 3"
            className="w-[350px] h-[220px] object-cover rounded-lg mb-4 md:mb-0 md:mr-6"
          />
          <div>
            <h3 className="text-2xl font-semibold mb-2">Porsche 911 Turbo</h3>
            <p className="text-gray-700 mb-2 text-lg">$180,000</p>
            <p className="text-gray-600 mb-4">
              Porsche 911 Turbo delivers precision handling and elegant design. 
              An icon in the world of sports cars.
            </p>
            <button className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700">
              View Details
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
