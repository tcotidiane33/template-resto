import { useEffect, useState } from 'react';
import { ordersService, Order } from '../../services/orders.service';

export default function AdminOrders() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const data = await ordersService.getAll();
        setOrders(data);
      } catch (error) {
        console.error('Error fetching orders:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  const handleStatusUpdate = async (orderId: string, newStatus: string) => {
    try {
      await ordersService.updateStatus(orderId, newStatus);
      const updatedOrders = orders.map((order) =>
        order.id === orderId ? { ...order, status: newStatus } : order
      );
      setOrders(updatedOrders);
      if (selectedOrder?.id === orderId) {
        setSelectedOrder({ ...selectedOrder, status: newStatus });
      }
    } catch (error) {
      console.error('Error updating status:', error);
    }
  };

  if (loading) {
    return <div className="container mx-auto px-4 py-8">Chargement...</div>;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8">Gestion des Commandes</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Liste des commandes */}
        <div className="lg:col-span-2">
          <div className="bg-white border rounded-lg overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left">Numéro</th>
                  <th className="px-4 py-3 text-left">Type</th>
                  <th className="px-4 py-3 text-left">Montant</th>
                  <th className="px-4 py-3 text-left">Statut</th>
                  <th className="px-4 py-3 text-left">Actions</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr
                    key={order.id}
                    className={`border-t cursor-pointer hover:bg-gray-50 ${
                      selectedOrder?.id === order.id ? 'bg-blue-50' : ''
                    }`}
                    onClick={() => setSelectedOrder(order)}
                  >
                    <td className="px-4 py-3">{order.orderNumber}</td>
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
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedOrder(order);
                        }}
                        className="text-blue-600 hover:text-blue-800"
                      >
                        Voir
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Détails de la commande */}
        <div className="lg:col-span-1">
          {selectedOrder ? (
            <div className="bg-white border rounded-lg p-6 sticky top-4">
              <h2 className="text-2xl font-semibold mb-4">Détails Commande</h2>
              <div className="space-y-4 mb-6">
                <div>
                  <strong>Numéro:</strong> {selectedOrder.orderNumber}
                </div>
                <div>
                  <strong>Type:</strong> {selectedOrder.type}
                </div>
                <div>
                  <strong>Montant:</strong>{' '}
                  {selectedOrder.totalAmount.toLocaleString('fr-FR')} FCFA
                </div>
                <div>
                  <strong>Statut:</strong> {selectedOrder.status}
                </div>
                {selectedOrder.deliveryAddress && (
                  <div>
                    <strong>Adresse:</strong>
                    <p className="text-sm text-gray-600">
                      {selectedOrder.deliveryAddress.street}
                      <br />
                      {selectedOrder.deliveryAddress.district}, {selectedOrder.deliveryAddress.city}
                    </p>
                  </div>
                )}
              </div>

              <div className="mb-6">
                <h3 className="font-semibold mb-2">Articles:</h3>
                <div className="space-y-2">
                  {selectedOrder.items.map((item) => (
                    <div key={item.id} className="text-sm">
                      {item.product.name} × {item.quantity} ={' '}
                      {item.subtotal.toLocaleString('fr-FR')} FCFA
                    </div>
                  ))}
                </div>
              </div>

              <div className="mb-6">
                <h3 className="font-semibold mb-2">Changer le statut:</h3>
                <select
                  value={selectedOrder.status}
                  onChange={(e) => handleStatusUpdate(selectedOrder.id, e.target.value)}
                  className="w-full px-4 py-2 border rounded"
                >
                  <option value="pending">En attente</option>
                  <option value="confirmed">Confirmée</option>
                  <option value="preparing">En préparation</option>
                  <option value="ready">Prête</option>
                  <option value="delivering">En livraison</option>
                  <option value="delivered">Livrée</option>
                </select>
              </div>

              <button
                onClick={() => setSelectedOrder(null)}
                className="w-full bg-gray-200 text-gray-800 px-4 py-2 rounded hover:bg-gray-300"
              >
                Fermer
              </button>
            </div>
          ) : (
            <div className="bg-gray-50 border rounded-lg p-6 text-center text-gray-500">
              Sélectionnez une commande pour voir les détails
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

