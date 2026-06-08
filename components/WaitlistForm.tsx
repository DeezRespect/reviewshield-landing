"use client";

import { useState } from "react";
import { db } from "@/lib/firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

const BUSINESS_TYPES = [
  { value: "consultorio", label: "🏥 Consultorio / Clínica" },
  { value: "gimnasio", label: "💪 Gimnasio / Centro deportivo" },
  { value: "restaurante", label: "🍽️ Restaurante / Cafetería" },
  { value: "hotel", label: "🏨 Hotel / Hospedaje" },
  { value: "peluqueria", label: "💇 Peluquería / Estética" },
  { value: "veterinaria", label: "🐾 Veterinaria" },
  { value: "taller", label: "🔧 Taller / Servicio técnico" },
  { value: "otro", label: "🏢 Otro negocio local" },
];

type FormState = "idle" | "loading" | "success" | "error";

interface FormData {
  nombre: string;
  email: string;
  telefono: string;
  tipoNegocio: string;
  ciudad: string;
}

export default function WaitlistForm() {
  const [formState, setFormState] = useState<FormState>("idle");
  const [form, setForm] = useState<FormData>({
    nombre: "",
    email: "",
    telefono: "",
    tipoNegocio: "",
    ciudad: "",
  });
  const [touched, setTouched] = useState<Partial<Record<keyof FormData, boolean>>>({});

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleBlur = (field: keyof FormData) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
  };

  const errors = {
    nombre: !form.nombre.trim() ? "Campo requerido" : null,
    email: !form.email.includes("@") ? "Email inválido" : null,
    tipoNegocio: !form.tipoNegocio ? "Seleccioná tu rubro" : null,
    ciudad: !form.ciudad.trim() ? "Campo requerido" : null,
  };

  const isValid = Object.values(errors).every((e) => e === null);

  const handleSubmit = async () => {
    // Marcar todos como tocados para mostrar errores
    setTouched({ nombre: true, email: true, tipoNegocio: true, ciudad: true });

    if (!isValid || formState === "loading") return;

    setFormState("loading");

    try {
      await addDoc(collection(db, "waitlist"), {
        nombre: form.nombre.trim(),
        email: form.email.toLowerCase().trim(),
        telefono: form.telefono.trim() || null,
        tipoNegocio: form.tipoNegocio,
        ciudad: form.ciudad.trim(),
        timestamp: serverTimestamp(),
        source: "landing_v1",
        converted: false,
        utmSource: typeof window !== "undefined"
          ? new URLSearchParams(window.location.search).get("utm_source")
          : null,
      });

      setFormState("success");
    } catch (err) {
      console.error("Error al guardar en Firestore:", err);
      setFormState("error");
    }
  };

  // ── SUCCESS STATE ──────────────────────────────────────────────────────────
  if (formState === "success") {
    return (
      <div className="text-center py-8">
        <div className="w-16 h-16 bg-emerald-950 border border-emerald-800 rounded-2xl flex items-center justify-center text-3xl mx-auto mb-4">
          🎉
        </div>
        <h3 className="text-xl font-bold mb-2 text-white">¡Estás adentro!</h3>
        <p className="text-gray-400 text-sm leading-relaxed max-w-xs mx-auto">
          Te mando un email en cuanto abramos la beta.
          <br />
          <span className="text-emerald-400">
            Revisá tu bandeja (y el spam, por las dudas).
          </span>
        </p>
        <p className="text-xs text-gray-600 mt-4">
          ¿Tenés WhatsApp? Te contacto directo cuando esté listo.
        </p>
      </div>
    );
  }

  // ── FORM ──────────────────────────────────────────────────────────────────
  return (
    <div className="flex flex-col gap-5">
      {/* Nombre */}
      <Field label="Tu nombre *" htmlFor="nombre" error={touched.nombre ? errors.nombre : null}>
        <input
          id="nombre"
          name="nombre"
          value={form.nombre}
          onChange={handleChange}
          onBlur={() => handleBlur("nombre")}
          placeholder="Juan García"
          autoComplete="name"
          className={inputClass(!!(touched.nombre && errors.nombre))}
        />
      </Field>

      {/* Email */}
      <Field label="Email *" htmlFor="email" error={touched.email ? errors.email : null}>
        <input
          id="email"
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
          onBlur={() => handleBlur("email")}
          placeholder="juan@tunegocio.com"
          autoComplete="email"
          className={inputClass(!!(touched.email && errors.email))}
        />
      </Field>

      {/* Tipo de negocio */}
      <Field
        label="Tipo de negocio *"
        htmlFor="tipoNegocio"
        error={touched.tipoNegocio ? errors.tipoNegocio : null}
      >
        <select
          id="tipoNegocio"
          name="tipoNegocio"
          value={form.tipoNegocio}
          onChange={handleChange}
          onBlur={() => handleBlur("tipoNegocio")}
          className={selectClass(!!(touched.tipoNegocio && errors.tipoNegocio))}
        >
          <option value="" disabled>
            Seleccioná tu rubro
          </option>
          {BUSINESS_TYPES.map((t) => (
            <option key={t.value} value={t.value}>
              {t.label}
            </option>
          ))}
        </select>
      </Field>

      {/* Ciudad */}
      <Field label="Ciudad *" htmlFor="ciudad" error={touched.ciudad ? errors.ciudad : null}>
        <input
          id="ciudad"
          name="ciudad"
          value={form.ciudad}
          onChange={handleChange}
          onBlur={() => handleBlur("ciudad")}
          placeholder="Comodoro Rivadavia"
          className={inputClass(!!(touched.ciudad && errors.ciudad))}
        />
      </Field>

      {/* WhatsApp — opcional */}
      <Field
        label="WhatsApp"
        htmlFor="telefono"
        sublabel="opcional — para contactarte directo"
      >
        <input
          id="telefono"
          name="telefono"
          type="tel"
          value={form.telefono}
          onChange={handleChange}
          placeholder="+549 297 4XXXXXX"
          autoComplete="tel"
          className={inputClass(false)}
        />
      </Field>

      {/* Submit */}
      <button
        onClick={handleSubmit}
        disabled={formState === "loading"}
        className="mt-1 w-full bg-emerald-500 hover:bg-emerald-400 
                   disabled:bg-gray-700 disabled:text-gray-500 disabled:cursor-not-allowed 
                   text-gray-950 font-bold py-4 rounded-xl text-sm 
                   transition-all duration-200 active:scale-95 
                   shadow-lg shadow-emerald-500/20 hover:shadow-emerald-400/30"
      >
        {formState === "loading" ? (
          <span className="flex items-center justify-center gap-2">
            <span className="w-4 h-4 border-2 border-gray-950/30 border-t-gray-950 rounded-full animate-spin" />
            Guardando...
          </span>
        ) : (
          "Quiero acceso anticipado →"
        )}
      </button>

      {/* Error de red */}
      {formState === "error" && (
        <p className="text-red-400 text-xs text-center bg-red-950/30 border border-red-900/50 rounded-lg py-2 px-3">
          Algo falló. Intentá de nuevo o escribime a{" "}
          <a href="mailto:hola@reviewshield.app" className="underline">
            hola@reviewshield.app
          </a>
        </p>
      )}

      <p className="text-xs text-gray-600 text-center">
        Sin spam · Sin tarjeta de crédito · Te contacto yo personalmente
      </p>
    </div>
  );
}

// ─── HELPERS ──────────────────────────────────────────────────────────────────

function inputClass(hasError: boolean): string {
  return [
    "w-full bg-gray-800 border rounded-xl px-4 py-3 text-sm text-white",
    "placeholder-gray-600 transition-colors duration-200",
    "focus:outline-none focus:ring-2 focus:ring-emerald-500/60 focus:ring-offset-1 focus:ring-offset-gray-900",
    hasError
      ? "border-red-800 focus:border-red-600"
      : "border-gray-700 focus:border-emerald-500",
  ].join(" ");
}

function selectClass(hasError: boolean): string {
  return [
    "w-full bg-gray-800 border rounded-xl px-4 py-3 text-sm text-white",
    "transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/60 focus:ring-offset-1 focus:ring-offset-gray-900 cursor-pointer pr-10",
    hasError
      ? "border-red-800 focus:border-red-600"
      : "border-gray-700 focus:border-emerald-500",
  ].join(" ");
}

interface FieldProps {
  label: string;
  sublabel?: string;
  error?: string | null;
  children: React.ReactNode;
  htmlFor?: string;
}

function Field({ label, sublabel, error, children, htmlFor }: FieldProps) {
  return (
    <div>
      <label htmlFor={htmlFor} className="block text-xs font-medium text-gray-400 mb-1.5">
        {label}
        {sublabel && (
          <span className="text-gray-600 font-normal ml-1">— {sublabel}</span>
        )}
      </label>
      {children}
      {error && (
        <p className="text-red-400 text-xs mt-1 ml-1">{error}</p>
      )}
    </div>
  );
}
