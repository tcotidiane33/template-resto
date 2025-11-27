export default function Home() {
  return (
    <div>
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-4">Bienvenue au Restaurant Français</h1>
          <p className="text-xl mb-8">Découvrez l'authenticité de la cuisine française en Côte d'Ivoire</p>
          <div className="flex gap-4 justify-center">
            <a href="/menu" className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition">
              Voir le Menu
            </a>
            <a href="/reservation" className="bg-transparent border-2 border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition">
              Réserver une Table
            </a>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-8">Nos Spécialités</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-gray-200 h-48 rounded-lg mb-4"></div>
              <h3 className="text-xl font-semibold mb-2">Coq au Vin</h3>
              <p>Notre spécialité maison</p>
            </div>
            <div className="text-center">
              <div className="bg-gray-200 h-48 rounded-lg mb-4"></div>
              <h3 className="text-xl font-semibold mb-2">Bouillabaisse</h3>
              <p>Un classique de la cuisine française</p>
            </div>
            <div className="text-center">
              <div className="bg-gray-200 h-48 rounded-lg mb-4"></div>
              <h3 className="text-xl font-semibold mb-2">Tarte Tatin</h3>
              <p>Dessert traditionnel</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

