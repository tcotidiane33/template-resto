export default function Footer() {
  return (
    <footer className="bg-gray-800 text-white py-8 mt-auto">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4">Restaurant Français</h3>
            <p className="text-gray-300">Votre restaurant français en Côte d'Ivoire</p>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-4">Contact</h3>
            <p className="text-gray-300">Email: contact@restaurant.ci</p>
            <p className="text-gray-300">Téléphone: +225 XX XX XX XX XX</p>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-4">Horaires</h3>
            <p className="text-gray-300">Lundi: Fermé</p>
            <p className="text-gray-300">Mardi - Dimanche: 12h - 15h / 19h - 23h</p>
          </div>
        </div>
        <div className="mt-8 text-center border-t border-gray-700 pt-8">
          <p className="text-gray-400">&copy; 2024 Restaurant Français. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
}

