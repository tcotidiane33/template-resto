import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { ordersService, Order } from '../services/orders.service';

export default function Orders() {
  const { id } = useParams();
  const [orders, setOrders] = useState<Order[]>([]);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        if (id) {
          const order = await ordersService.getOne(id);
          setSelectedOrder(order);
        } else {
          const data = await ordersService.getAll();
          setOrders(data);
        }
      } catch (error) {
        console.error('Error fetching orders:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [id]);

  if (loading) {
    return <div className="container mx-auto px-4 py-8">Chargement...</div>;
  }

  if (selectedOrder) {
    return (
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-8">Détails de la Commande</h1>
        <div className="bg-white border rounded-lg p-6 max-w-2xl">
          <div className="mb-6">
            <h2 className="text-2xl font-semibold mb-4">Commande #{selectedOrder.orderNumber}</h2>
            <div className="space-y-2">
              <div>
                <strong>Statut:</strong>{' '}
                <span
                  className={`px-2 py-1 rounded text-sm ${
                    selectedOrder.status === 'pending'
                      ? 'bg-yellow-100 text-yellow-800'
                      : selectedOrder.status === 'delivered'
                      ? 'bg-green-100 text-green-800'
                      : 'bg-blue-100 text-blue-800'
                  }`}
                >
                  {selectedOrder.status}
                </span>
              </div>
              <div>
                <strong>Type:</strong> {selectedOrder.type}
              </div>
              <div>
                <strong>Date:</strong>{' '}
                {new Date(selectedOrder.createdAt).toLocaleString('fr-FR')}
              </div>
              {selectedOrder.deliveryAddress && (
                <div>
                  <strong>Adresse de livraison:</strong>
                  <p className="text-gray-600">
                    {selectedOrder.deliveryAddress.street}
                    <br />
                    {selectedOrder.deliveryAddress.district}, {selectedOrder.deliveryAddress.city}
                  </p>
                </div>
              )}
            </div>
          </div>

          <div className="mb-6">
            <h3 className="text-xl font-semibold mb-4">Articles</h3>
            <div className="space-y-2">
              {selectedOrder.items.map((item) => (
                <div key={item.id} className="flex justify-between border-b pb-2">
                  <div>
                    <p className="font-semibold">{item.product.name}</p>
                    <p className="text-sm text-gray-600">
                      {item.unitPrice.toLocaleString('fr-FR')} FCFA × {item.quantity}
                    </p>
                  </div>
                  <p className="font-semibold">
                    {item.subtotal.toLocaleString('fr-FR')} FCFA
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="border-t pt-4">
            <div className="flex justify-between mb-2">
              <span>Sous-total:</span>
              <span>{(selectedOrder.totalAmount - selectedOrder.deliveryFee).toLocaleString('fr-FR')} FCFA</span>
            </div>
            {selectedOrder.deliveryFee > 0 && (
              <div className="flex justify-between mb-2">
                <span>Frais de livraison:</span>
                <span>{selectedOrder.deliveryFee.toLocaleString('fr-FR')} FCFA</span>
              </div>
            )}
            <div className="flex justify-between font-bold text-xl pt-2 border-t">
              <span>Total:</span>
              <span>{selectedOrder.totalAmount.toLocaleString('fr-FR')} FCFA</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8">Mes Commandes</h1>
      {orders.length === 0 ? (
        <div className="text-center py-8">
          <p className="text-gray-500 mb-4">Vous n'avez pas encore de commandes.</p>
          <a href="/menu" className="text-blue-600 hover:text-blue-800">
            Voir le menu
          </a>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <div
              key={order.id}
              className="bg-white border rounded-lg p-6 hover:shadow-md transition cursor-pointer"
              onClick={() => setSelectedOrder(order)}
            >
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="text-xl font-semibold">Commande #{order.orderNumber}</h3>
                  <p className="text-gray-600">
                    {new Date(order.createdAt).toLocaleDateString('fr-FR')}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-blue-600">
                    {order.totalAmount.toLocaleString('fr-FR')} FCFA
                  </p>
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
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
