#!/bin/bash

echo "🧪 Test de l'API Restaurant"
echo "============================"
echo ""

API_URL="http://localhost:3001/api"

echo "1. Health Check..."
curl -s "$API_URL/health" | python3 -m json.tool
echo ""

echo "2. Test Inscription..."
REGISTER_RESPONSE=$(curl -s -X POST "$API_URL/auth/register" \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test2@example.com",
    "firstName": "Jean",
    "lastName": "Dupont",
    "password": "test123456"
  }')

echo "$REGISTER_RESPONSE" | python3 -m json.tool
TOKEN=$(echo "$REGISTER_RESPONSE" | python3 -c "import sys, json; print(json.load(sys.stdin).get('access_token', ''))")
echo ""

echo "3. Test Connexion..."
LOGIN_RESPONSE=$(curl -s -X POST "$API_URL/auth/login" \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test2@example.com",
    "password": "test123456"
  }')
echo "$LOGIN_RESPONSE" | python3 -m json.tool
echo ""

echo "4. Test Liste Produits..."
curl -s "$API_URL/products" | python3 -c "import sys, json; data = json.load(sys.stdin); print(f'Nombre de produits: {len(data)}'); [print(f'  - {p[\"name\"]}: {p[\"price\"]} FCFA') for p in data[:3]]"
echo ""

echo "5. Test Catégories..."
curl -s "$API_URL/products/categories" | python3 -c "import sys, json; data = json.load(sys.stdin); print(f'Nombre de catégories: {len(data)}'); [print(f'  - {c[\"name\"]}') for c in data]"
echo ""

echo "6. Test Réservation (sans auth)..."
RESERVATION_RESPONSE=$(curl -s -X POST "$API_URL/reservations" \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "Marie",
    "lastName": "Martin",
    "email": "marie@example.com",
    "phone": "+225 07 12 34 56 78",
    "reservationDate": "2024-12-15",
    "reservationTime": "19:30",
    "numberOfGuests": 2
  }')
echo "$RESERVATION_RESPONSE" | python3 -m json.tool
echo ""

echo "✅ Tests terminés !"

