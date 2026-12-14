import type { Metadata } from "next";

export const metadata: Metadata = { title: "Política de privacidad", alternates: { canonical: "/privacidad" } };

export default function Privacidad() {
  return (
    <div className="max-w-3xl mx-auto px-5 py-14 text-gris-calido">
      <h1 className="font-titulo font-semibold text-ciruela text-3xl md:text-4xl">Política de privacidad</h1>
      <p className="mt-1 text-sm">Última actualización: 14 de diciembre de 2026</p>
      <h2 className="font-titulo font-semibold text-ciruela text-xl mt-8">Quiénes somos</h2>
      <p className="mt-2 leading-relaxed">Shammah Bebé hace productos para bebé a mano en San Luis, Argentina.</p>
      <h2 className="font-titulo font-semibold text-ciruela text-xl mt-8">Pedidos</h2>
      <p className="mt-2 leading-relaxed">Los pedidos y consultas se hacen por WhatsApp. Los datos que nos pases ahí (nombre, dirección de envío y lo que pidas) los usamos solo para preparar, cobrar y enviar tu compra.</p>
      <h2 className="font-titulo font-semibold text-ciruela text-xl mt-8">Estadísticas y cookies</h2>
      <p className="mt-2 leading-relaxed">Usamos Microsoft Clarity, que usa cookies, para ver cómo se usa el sitio (páginas visitadas, toques y desplazamiento) y mejorarlo. Lo que escribís en los formularios queda oculto.</p>
      <h2 className="font-titulo font-semibold text-ciruela text-xl mt-8">Tus derechos</h2>
      <p className="mt-2 leading-relaxed">No vendemos tus datos. Podés pedir ver, corregir o borrar tus datos personales cuando quieras, como lo establece la Ley 25.326 de Protección de Datos Personales.</p>
      <p className="mt-2 leading-relaxed">
        Más información: <a className="underline" href="https://privacy.microsoft.com/es-es/privacystatement" target="_blank" rel="noopener noreferrer">Microsoft</a>.
      </p>
      <h2 className="font-titulo font-semibold text-ciruela text-xl mt-8">Contacto</h2>
      <p className="mt-2 leading-relaxed">
        Escribinos por <a className="underline" href="https://wa.me/5492664003795">WhatsApp</a>.
      </p>
    </div>
  );
}
