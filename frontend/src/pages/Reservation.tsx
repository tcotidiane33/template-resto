import { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '../store/store';
import { reservationsService, CreateReservationDto } from '../services/reservations.service';

export default function Reservation() {
  const { user } = useSelector((state: RootState) => state.auth);
  const [formData, setFormData] = useState<CreateReservationDto>({
    firstName: user?.firstName || '',
    lastName: user?.lastName || '',
    email: user?.email || '',
    phone: '',
    reservationDate: '',
    reservationTime: '',
    numberOfGuests: 1,
    specialRequests: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [available, setAvailable] = useState<boolean | null>(null);

  // Vérifier la disponibilité quand la date/heure change
  useEffect(() => {
    if (formData.reservationDate && formData.reservationTime) {
      reservationsService
        .checkAvailability(formData.reservationDate, formData.reservationTime)
        .then((result) => setAvailable(result.available))
        .catch(() => setAvailable(null));
    }
  }, [formData.reservationDate, formData.reservationTime]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await reservationsService.create(formData);
      setSuccess(true);
      // Réinitialiser le formulaire
      setFormData({
        firstName: user?.firstName || '',
        lastName: user?.lastName || '',
        email: user?.email || '',
        phone: '',
        reservationDate: '',
        reservationTime: '',
        numberOfGuests: 1,
        specialRequests: '',
      });
    } catch (err: any) {
      setError(err.response?.data?.message || 'Erreur lors de la réservation');
    } finally {
      setLoading(false);
    }
  };

  // Date minimum = aujourd'hui
  const today = new Date().toISOString().split('T')[0];
  // Date maximum = dans 30 jours
  const maxDate = new Date();
  maxDate.setDate(maxDate.getDate() + 30);
  const maxDateStr = maxDate.toISOString().split('T')[0];

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8">Réserver une Table</h1>
      <div className="max-w-2xl">
        {success && (
          <div className="bg-green-100 text-green-700 p-4 rounded mb-4">
            Réservation effectuée avec succès ! Vous recevrez un email de confirmation.
          </div>
        )}
        {error && (
          <div className="bg-red-100 text-red-700 p-4 rounded mb-4">{error}</div>
        )}
        {available === false && (
          <div className="bg-yellow-100 text-yellow-700 p-4 rounded mb-4">
            Ce créneau n'est plus disponible. Veuillez choisir un autre horaire.
          </div>
        )}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block mb-2 font-semibold">Date</label>
              <input
                type="date"
                value={formData.reservationDate}
                onChange={(e) =>
                  setFormData({ ...formData, reservationDate: e.target.value })
                }
                min={today}
                max={maxDateStr}
                className="w-full px-4 py-2 border rounded"
                required
              />
            </div>
            <div>
              <label className="block mb-2 font-semibold">Heure</label>
              <input
                type="time"
                value={formData.reservationTime}
                onChange={(e) =>
                  setFormData({ ...formData, reservationTime: e.target.value })
                }
                min="12:00"
                max="22:00"
                className="w-full px-4 py-2 border rounded"
                required
              />
            </div>
          </div>
          <div>
            <label className="block mb-2 font-semibold">Nombre de personnes</label>
            <input
              type="number"
              min="1"
              max="20"
              value={formData.numberOfGuests}
              onChange={(e) =>
                setFormData({ ...formData, numberOfGuests: parseInt(e.target.value) })
              }
              className="w-full px-4 py-2 border rounded"
              required
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block mb-2 font-semibold">Prénom</label>
              <input
                type="text"
                value={formData.firstName}
                onChange={(e) =>
                  setFormData({ ...formData, firstName: e.target.value })
                }
                className="w-full px-4 py-2 border rounded"
                required
              />
            </div>
            <div>
              <label className="block mb-2 font-semibold">Nom</label>
              <input
                type="text"
                value={formData.lastName}
                onChange={(e) =>
                  setFormData({ ...formData, lastName: e.target.value })
                }
                className="w-full px-4 py-2 border rounded"
                required
              />
            </div>
          </div>
          <div>
            <label className="block mb-2 font-semibold">Email</label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
              className="w-full px-4 py-2 border rounded"
              required
            />
          </div>
          <div>
            <label className="block mb-2 font-semibold">Téléphone</label>
            <input
              type="tel"
              value={formData.phone}
              onChange={(e) =>
                setFormData({ ...formData, phone: e.target.value })
              }
              placeholder="+225 07 12 34 56 78"
              className="w-full px-4 py-2 border rounded"
              required
            />
          </div>
          <div>
            <label className="block mb-2 font-semibold">
              Message spécial (allergies, occasion...)
            </label>
            <textarea
              value={formData.specialRequests}
              onChange={(e) =>
                setFormData({ ...formData, specialRequests: e.target.value })
              }
              className="w-full px-4 py-2 border rounded"
              rows={4}
              placeholder="Ex: Anniversaire, allergie aux fruits de mer..."
            />
          </div>
          <button
            type="submit"
            disabled={loading || available === false}
            className="w-full bg-blue-600 text-white px-6 py-3 rounded hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed font-semibold"
          >
            {loading ? 'Traitement...' : 'Réserver'}
          </button>
        </form>
      </div>
    </div>
  );
}
