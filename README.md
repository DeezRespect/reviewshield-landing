# 🛡️ ReviewShield — Landing Page

Landing page de lista de espera para ReviewShield.  
Stack: **Next.js 14 + Tailwind CSS + Firebase Firestore**

---

## 🚀 Setup completo desde cero

### 1. Clonar e instalar dependencias

```bash
git clone https://github.com/TU_USUARIO/reviewshield-landing.git
cd reviewshield-landing
npm install
```

### 2. Configurar Firebase

1. Ir a [console.firebase.google.com](https://console.firebase.google.com)
2. Crear proyecto nuevo → nombre: `reviewshield`
3. Ir a **Firestore Database** → Crear base de datos → Modo producción → Región: `us-east1`
4. Ir a **Configuración del proyecto** (engranaje) → Tus apps → Agregar app Web (`</>`)
5. Copiar las credenciales

### 3. Crear el archivo de variables de entorno

```bash
cp .env.example .env.local
```

Editar `.env.local` con tus credenciales reales de Firebase:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=AIzaSy...
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=reviewshield-xxxxx.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=reviewshield-xxxxx
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=reviewshield-xxxxx.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=123456789
NEXT_PUBLIC_FIREBASE_APP_ID=1:123456789:web:abc123
```

### 4. Deploy de las reglas de Firestore

```bash
# Instalar Firebase CLI (una sola vez)
npm install -g firebase-tools

# Login
firebase login

# Inicializar en el proyecto (seleccionar solo Firestore)
firebase init firestore

# Cuando pregunte por el archivo de reglas, escribir: firestore.rules
# Cuando pregunte por índices, aceptar el default

# Deploy de reglas
firebase deploy --only firestore:rules
```

### 5. Correr en desarrollo

```bash
npm run dev
```

Abrir [http://localhost:3000](http://localhost:3000)

---

## 📦 Deploy a producción

### Opción A — Vercel (recomendado, gratis)

```bash
# Instalar Vercel CLI
npm install -g vercel

# Deploy
vercel

# En el wizard:
# - Framework: Next.js (lo detecta automático)
# - Variables de entorno: cargar las mismas del .env.local

# Para deployar producción:
vercel --prod
```

O conectar el repo en [vercel.com](https://vercel.com) y se deployea automático en cada push.

### Opción B — Firebase Hosting

```bash
npm run build

# Si no está inicializado:
firebase init hosting
# Public directory: out
# Single page app: Yes
# GitHub actions: No

# En next.config.js agregar: output: 'export'
# Luego:
firebase deploy --only hosting
```

---

## 📁 Estructura del proyecto

```
reviewshield-landing/
├── app/
│   ├── globals.css          # Estilos globales + Tailwind
│   ├── layout.tsx           # Root layout + metadata SEO
│   └── page.tsx             # Landing page completa
├── components/
│   └── WaitlistForm.tsx     # Formulario con validación + Firebase
├── lib/
│   └── firebase.ts          # Inicialización de Firebase
├── public/                  # Assets estáticos (logo, favicon, etc.)
├── .env.example             # Template de variables de entorno
├── .env.local               # Variables reales (NO subir a GitHub)
├── .gitignore
├── firestore.rules          # Reglas de seguridad de Firestore
├── next.config.js
├── package.json
├── postcss.config.js
├── tailwind.config.ts
└── tsconfig.json
```

---

## 🗃️ Datos que se guardan en Firestore

Colección: `/waitlist/{docId}`

```typescript
{
  nombre: string,          // Nombre del dueño del negocio
  email: string,           // Email (lowercase, trimmed)
  tipoNegocio: string,     // consultorio | gimnasio | restaurante | hotel | ...
  ciudad: string,          // Ciudad del negocio
  telefono: string | null, // WhatsApp opcional
  timestamp: Timestamp,    // Fecha de registro (serverTimestamp)
  source: "landing_v1",    // Para trackear versiones del formulario
  converted: false,        // Para marcar cuando se convierte en cliente
  utmSource: string | null // UTM de tráfico si aplica
}
```

---

## 🔒 Seguridad

- Las reglas de Firestore solo permiten **crear** documentos en `/waitlist`
- No se puede leer, editar ni borrar desde el cliente
- Los datos sensibles solo son accesibles desde la consola de Firebase
- Las credenciales de Firebase en `.env.local` **nunca se suben a GitHub**

---

## 📧 Próximos pasos post-lanzamiento

1. Conectar [Resend](https://resend.com) o SendGrid para email de confirmación automático
2. Agregar Google Analytics o Plausible para trackear conversión del formulario
3. Migrar leads calificados a clientes beta de la app Flutter

---

## 🛠️ Comandos útiles

```bash
npm run dev          # Desarrollo local en localhost:3000
npm run build        # Build de producción
npm run start        # Correr build de producción localmente
npm run lint         # Lint del código

firebase deploy --only firestore:rules   # Deploy solo reglas
vercel --prod                            # Deploy a producción en Vercel
```
