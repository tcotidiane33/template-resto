import { useEffect, useState } from 'react';
import { ordersService, Order } from '../../services/orders.service';
import { reservationsService, Reservation } from '../../services/reservations.service';

export default function AdminDashboard() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    todayOrders: 0,
    todayRevenue: 0,
    todayReservations: 0,
    pendingOrders: 0,
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [ordersData, reservationsData] = await Promise.all([
          ordersService.getAll(),
          reservationsService.getAll(),
        ]);

        setOrders(ordersData);
        setReservations(reservationsData);

        // Calculer les statistiques
        const today = new Date().toISOString().split('T')[0];
        const todayOrders = ordersData.filter(
          (order) => order.createdAt.split('T')[0] === today
        );
        const todayRevenue = todayOrders.reduce((sum, order) => sum + order.totalAmount, 0);
        const todayReservations = reservationsData.filter(
          (res) => res.reservationDate === today
        );
        const pendingOrders = ordersData.filter((order) => order.status === 'pending').length;

        setStats({
          todayOrders: todayOrders.length,
          todayRevenue,
          todayReservations: todayReservations.length,
          pendingOrders,
        });
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return <div className="container mx-auto px-4 py-8">Chargement...</div>;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8">Dashboard Admin</h1>

      {/* Statistiques */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-blue-50 p-6 rounded-lg">
          <h3 className="text-lg font-semibold text-gray-600 mb-2">Commandes Aujourd'hui</h3>
          <p className="text-3xl font-bold text-blue-600">{stats.todayOrders}</p>
        </div>
        <div className="bg-green-50 p-6 rounded-lg">
          <h3 className="text-lg font-semibold text-gray-600 mb-2">Revenus Aujourd'hui</h3>
          <p className="text-3xl font-bold text-green-600">
            {stats.todayRevenue.toLocaleString('fr-FR')} FCFA
          </p>
        </div>
        <div className="bg-purple-50 p-6 rounded-lg">
          <h3 className="text-lg font-semibold text-gray-600 mb-2">Réservations Aujourd'hui</h3>
          <p className="text-3xl font-bold text-purple-600">{stats.todayReservations}</p>
        </div>
        <div className="bg-orange-50 p-6 rounded-lg">
          <h3 className="text-lg font-semibold text-gray-600 mb-2">Commandes en Attente</h3>
          <p className="text-3xl font-bold text-orange-600">{stats.pendingOrders}</p>
        </div>
      </div>

      {/* Commandes récentes */}
      <div className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">Commandes Récentes</h2>
        <div className="bg-white border rounded-lg overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left">Numéro</th>
                <th className="px-4 py-3 text-left">Client</th>
                <th className="px-4 py-3 text-left">Type</th>
                <th className="px-4 py-3 text-left">Montant</th>
                <th className="px-4 py-3 text-left">Statut</th>
                <th className="px-4 py-3 text-left">Date</th>
              </tr>
            </thead>
            <tbody>
              {orders.slice(0, 10).map((order) => (
                <tr key={order.id} className="border-t">
                  <td className="px-4 py-3">{order.orderNumber}</td>
                  <td className="px-4 py-3">Client #{order.userId.substring(0, 8)}</td>
                  <td className="px-4 py-3 capitalize">{order.type}</td>
                  <td className="px-4 py-3 font-semibold">
                    {order.totalAmount.toLocaleString('fr-FR')} FCFA
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`px-2 py-1 rounded text-sm ${
                        order.status === 'pending'
                          ? 'bg-yellow-100 text-yellow-800'
                          : order.status === 'delivered'
                          ? 'bg-green-100 text-green-800'
                          : 'bg-blue-100 text-blue-800'
                      }`}
                    >
                      {order.status}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    {new Date(order.createdAt).toLocaleDateString('fr-FR')}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Réservations récentes */}
      <div>
        <h2 className="text-2xl font-semibold mb-4">Réservations Récentes</h2>
        <div className="bg-white border rounded-lg overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left">Nom</th>
                <th className="px-4 py-3 text-left">Date</th>
                <th className="px-4 py-3 text-left">Heure</th>
                <th className="px-4 py-3 text-left">Personnes</th>
                <th className="px-4 py-3 text-left">Statut</th>
              </tr>
            </thead>
            <tbody>
              {reservations.slice(0, 10).map((reservation) => (
                <tr key={reservation.id} className="border-t">
                  <td className="px-4 py-3">
                    {reservation.firstName} {reservation.lastName}
                  </td>
                  <td className="px-4 py-3">
                    {new Date(reservation.reservationDate).toLocaleDateString('fr-FR')}
                  </td>
                  <td className="px-4 py-3">{reservation.reservationTime}</td>
                  <td className="px-4 py-3">{reservation.numberOfGuests}</td>
                  <td className="px-4 py-3">
                    <span
                      className={`px-2 py-1 rounded text-sm ${
                        reservation.status === 'pending'
                          ? 'bg-yellow-100 text-yellow-800'
                          : reservation.status === 'confirmed'
                          ? 'bg-green-100 text-green-800'
                          : 'bg-gray-100 text-gray-800'
                      }`}
                    >
                      {reservation.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

