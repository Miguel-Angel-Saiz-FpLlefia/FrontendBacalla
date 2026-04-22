# Frontend IA4 - Examen API REST i Next.js

Frontend amb Next.js (App Router) per consumir una API de bacalla.

Inclou:

- Llistat de varietats (GET /api/bacalla)
- Detall per id (GET /api/bacalla/:id)
- Formulari interactiu d'alta (POST /api/bacalla)
- Carpeta services per centralitzar fetch i URL base de l'API

## Requisits

- Node.js 20+
- npm 10+

## Instal-lacio i execucio en local

1. Instal-la dependencies:

```bash
npm install
```

2. Crea el fitxer d'entorn local a partir de l'exemple:

```bash
cp .env.example .env.local
```

En Windows PowerShell, pots fer:

```powershell
Copy-Item .env.example .env.local
```

3. Edita .env.local i posa la URL real del backend:

```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:4000
```

4. Arrenca el frontend:

```bash
npm run dev
```

5. Obre:

- http://localhost:3000

## Scripts

- npm run dev
- npm run build
- npm run start
- npm run lint

## Estructura rellevant

- src/app/page.tsx: llistat
- src/app/bacalla/[id]/page.tsx: detall
- src/app/afegir/page.tsx: pantalla de formulari
- src/components/BacallaForm.tsx: component client interactiu
- src/services/api.ts: URL base i construccio d'URLs
- src/services/bacalla.service.ts: crides HTTP a l'API
- src/types/bacalla.ts: tipus del domini

## Contracte API esperat

### GET /api/bacalla

Resposta 200 (exemple):

```json
[
  {
    "id": "1",
    "nom": "Bacalla salat",
    "origen": "Islandia",
    "tipus": "salat",
    "descripcio": "Peix conservat en sal per a coccions llargues."
  }
]
```

### GET /api/bacalla/:id

Resposta 200 (exemple):

```json
{
  "id": "1",
  "nom": "Bacalla salat",
  "origen": "Islandia",
  "tipus": "salat",
  "descripcio": "Peix conservat en sal per a coccions llargues."
}
```

Resposta 404 (exemple):

```json
{
  "message": "No trobat"
}
```

### POST /api/bacalla

Cos de peticio (exemple):

```json
{
  "nom": "Esqueixat de bacalla",
  "origen": "Catalunya",
  "tipus": "esqueixat",
  "descripcio": "Bacalla dessalat i esmicolat per amanides o tapes."
}
```

Resposta 201 (exemple):

```json
{
  "id": "6",
  "nom": "Esqueixat de bacalla",
  "origen": "Catalunya",
  "tipus": "esqueixat",
  "descripcio": "Bacalla dessalat i esmicolat per amanides o tapes."
}
```

Resposta 400 (exemple):

```json
{
  "message": "Falten camps obligatoris"
}
```

## Desplegament a Vercel

1. Puja el repositori a GitHub.
2. Importa el projecte a Vercel.
3. Defineix la variable d'entorn NEXT_PUBLIC_API_BASE_URL amb la URL publica de la teva API Express desplegada.
4. Redeploy i comprova:

- Llistat funcional
- Detall funcional
- Formulari POST funcional (si el backend implementa l'endpoint)
