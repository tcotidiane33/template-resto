import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { RootState } from '../store/store';
import { removeItem, updateQuantity, clearCart } from '../store/slices/cartSlice';
import { ordersService, CreateOrderDto, DeliveryAddress } from '../services/orders.service';

export default function Checkout() {
  const { items } = useSelector((state: RootState) => state.cart);
  const { isAuthenticated } = useSelector((state: RootState) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [orderType, setOrderType] = useState<'delivery' | 'takeaway'>('delivery');
  const [deliveryAddress, setDeliveryAddress] = useState<DeliveryAddress>({
    street: '',
    city: 'Abidjan',
    district: '',
  });
  const [paymentMethod, setPaymentMethod] = useState('mobile_money');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Calculer le total
  const subtotal = items.reduce(
    (sum, item) => sum + Number(item.product.price) * item.quantity,
    0
  );
  const deliveryFee = orderType === 'delivery' ? 2000 : 0;
  const total = subtotal + deliveryFee;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    if (items.length === 0) {
      setError('Votre panier est vide');
      return;
    }

    setError('');
    setLoading(true);

    try {
      const orderData: CreateOrderDto = {
        type: orderType,
        items: items.map((item) => ({
          productId: item.product.id,
          quantity: item.quantity,
          specialInstructions: item.specialInstructions,
        })),
        paymentMethod,
        ...(orderType === 'delivery' && { deliveryAddress }),
      };

      const order = await ordersService.create(orderData);
      dispatch(clearCart());
      navigate(`/orders/${order.id}`);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Erreur lors de la commande');
    } finally {
      setLoading(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <h1 className="text-4xl font-bold mb-4">Votre panier est vide</h1>
        <p className="mb-8">Ajoutez des produits depuis le menu pour continuer.</p>
        <a href="/menu" className="bg-blue-600 text-white px-6 py-3 rounded hover:bg-blue-700">
          Voir le Menu
        </a>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8">Finaliser la Commande</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Panier */}
        <div className="lg:col-span-2">
          <h2 className="text-2xl font-semibold mb-4">Votre Commande</h2>
          <div className="space-y-4 mb-6">
            {items.map((item) => (
              <div key={item.product.id} className="border rounded-lg p-4 flex justify-between items-center">
                <div className="flex-1">
                  <h3 className="font-semibold">{item.product.name}</h3>
                  <p className="text-sm text-gray-600">
                    {Number(item.product.price).toLocaleString('fr-FR')} FCFA × {item.quantity}
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() =>
                        dispatch(updateQuantity({ productId: item.product.id, quantity: item.quantity - 1 }))
                      }
                      className="w-8 h-8 rounded border flex items-center justify-center"
                    >
                      -
                    </button>
                    <span>{item.quantity}</span>
                    <button
                      onClick={() =>
                        dispatch(updateQuantity({ productId: item.product.id, quantity: item.quantity + 1 }))
                      }
                      className="w-8 h-8 rounded border flex items-center justify-center"
                    >
                      +
                    </button>
                  </div>
                  <span className="font-bold">
                    {(Number(item.product.price) * item.quantity).toLocaleString('fr-FR')} FCFA
                  </span>
                  <button
                    onClick={() => dispatch(removeItem(item.product.id))}
                    className="text-red-600 hover:text-red-800"
                  >
                    ✕
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Type de commande */}
          <div className="mb-6">
            <h3 className="text-xl font-semibold mb-4">Type de commande</h3>
            <div className="flex gap-4">
              <button
                onClick={() => setOrderType('delivery')}
                className={`px-6 py-3 rounded ${
                  orderType === 'delivery'
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-200 hover:bg-gray-300'
                }`}
              >
                Livraison
              </button>
              <button
                onClick={() => setOrderType('takeaway')}
                className={`px-6 py-3 rounded ${
                  orderType === 'takeaway'
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-200 hover:bg-gray-300'
                }`}
              >
                À emporter
              </button>
            </div>
          </div>

          {/* Adresse de livraison */}
          {orderType === 'delivery' && (
            <div className="mb-6">
              <h3 className="text-xl font-semibold mb-4">Adresse de livraison</h3>
              <div className="space-y-4">
                <input
                  type="text"
                  placeholder="Rue"
                  value={deliveryAddress.street}
                  onChange={(e) =>
                    setDeliveryAddress({ ...deliveryAddress, street: e.target.value })
                  }
                  className="w-full px-4 py-2 border rounded"
                  required
                />
                <select
                  value={deliveryAddress.district}
                  onChange={(e) =>
                    setDeliveryAddress({ ...deliveryAddress, district: e.target.value })
                  }
                  className="w-full px-4 py-2 border rounded"
                  required
                >
                  <option value="">Sélectionner un quartier</option>
                  <option value="Cocody">Cocody</option>
                  <option value="Marcory">Marcory</option>
                  <option value="Plateau">Plateau</option>
                  <option value="Adjamé">Adjamé</option>
                  <option value="Treichville">Treichville</option>
                  <option value="Yopougon">Yopougon</option>
                </select>
              </div>
            </div>
          )}

          {/* Paiement */}
          <div className="mb-6">
            <h3 className="text-xl font-semibold mb-4">Méthode de paiement</h3>
            <div className="space-y-2">
              <label className="flex items-center gap-2">
                <input
                  type="radio"
                  name="payment"
                  value="mobile_money"
                  checked={paymentMethod === 'mobile_money'}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                />
                Mobile Money (Orange Money / MTN)
              </label>
              <label className="flex items-center gap-2">
                <input
                  type="radio"
                  name="payment"
                  value="cash"
                  checked={paymentMethod === 'cash'}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                />
                Espèces (à la livraison/récupération)
              </label>
            </div>
            {paymentMethod === 'mobile_money' && (
              <input
                type="tel"
                placeholder="Numéro de téléphone"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                className="w-full mt-4 px-4 py-2 border rounded"
              />
            )}
          </div>
        </div>

        {/* Récapitulatif */}
        <div className="lg:col-span-1">
          <div className="bg-gray-50 rounded-lg p-6 sticky top-4">
            <h2 className="text-2xl font-semibold mb-4">Récapitulatif</h2>
            <div className="space-y-2 mb-4">
              <div className="flex justify-between">
                <span>Sous-total</span>
                <span>{subtotal.toLocaleString('fr-FR')} FCFA</span>
              </div>
              {deliveryFee > 0 && (
                <div className="flex justify-between">
                  <span>Frais de livraison</span>
                  <span>{deliveryFee.toLocaleString('fr-FR')} FCFA</span>
                </div>
              )}
              <div className="border-t pt-2 flex justify-between font-bold text-xl">
                <span>Total</span>
                <span>{total.toLocaleString('fr-FR')} FCFA</span>
              </div>
            </div>
            {error && <div className="bg-red-100 text-red-700 p-3 rounded mb-4">{error}</div>}
            <button
              onClick={handleSubmit}
              disabled={loading || !isAuthenticated}
              className="w-full bg-blue-600 text-white px-6 py-3 rounded hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed font-semibold"
            >
              {loading ? 'Traitement...' : 'Commander'}
            </button>
            {!isAuthenticated && (
              <p className="text-sm text-center mt-4 text-gray-600">
                <a href="/login" className="text-blue-600">Connectez-vous</a> pour commander
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
