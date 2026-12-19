import React, { useMemo, useState } from 'react';
import { Check, MessageCircle, Minus, Plus, X } from 'lucide-react';
import {
  BRAND_IDENTITY,
  PRODUCTS,
  buildWhatsAppLink,
  formatOptionalPrice,
} from '../../assets/assetRegistry';

interface OrderDrawerProps {
  open: boolean;
  initialProductId: string;
  onClose: () => void;
}

export const OrderDrawer: React.FC<OrderDrawerProps> = ({
  open,
  initialProductId,
  onClose,
}) => {
  const [selectedId, setSelectedId] = useState(initialProductId);
  const [quantity, setQuantity] = useState(1);
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [location, setLocation] = useState('');
  const [message, setMessage] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [preparedUrl, setPreparedUrl] = useState<string | null>(null);

  React.useEffect(() => {
    if (open) {
      setSelectedId(initialProductId);
      setErrorMsg('');
      setPreparedUrl(null);
    }
  }, [open, initialProductId]);

  const product = useMemo(
    () => PRODUCTS.find((p) => p.id === selectedId) ?? PRODUCTS[0],
    [selectedId]
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim()) {
      setErrorMsg('Merci d’indiquer votre nom complet.');
      return;
    }
    if (!phone.trim() || phone.replace(/\D/g, '').length < 8) {
      setErrorMsg('Merci d’indiquer un numéro de téléphone valide.');
      return;
    }
    if (!location.trim()) {
      setErrorMsg('Merci d’indiquer votre ville ou quartier de livraison.');
      return;
    }

    setErrorMsg('');
    const lines = [
      `Bonjour ${BRAND_IDENTITY.name}, je souhaite passer une commande :`,
      `• Produit : ${product.name} (${product.format})`,
      `• Quantité : ${quantity}`,
      typeof product.priceFcfa === 'number'
        ? `• Tarif unitaire : ${formatOptionalPrice(product.priceFcfa)}`
        : '• Merci de me confirmer le tarif et la disponibilité.',
      '',
      `Nom : ${fullName.trim()}`,
      `Téléphone : ${phone.trim()}`,
      `Livraison : ${location.trim()}`,
    ];
    if (message.trim()) {
      lines.push(`Note : ${message.trim()}`);
    }

    setPreparedUrl(buildWhatsAppLink(lines.join('\n')));
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[60] flex justify-end bg-[#341707]/65"
      role="dialog"
      aria-modal="true"
      aria-label="Commander du miel Kër Lem"
    >
      <button
        type="button"
        onClick={onClose}
        className="flex-1 cursor-default"
        aria-label="Fermer le panneau"
      />

      <div className="relative flex h-full w-full max-w-[460px] flex-col overflow-y-auto bg-[#FBF3EC] text-[#612F12] shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#612F12]/14 px-6 py-5">
          <div>
            <p className="text-xs text-[#6E6002]">Commande directe</p>
            <h2 className="font-display mt-0.5 text-2xl font-semibold text-[#612F12]">
              Contacter Kër Lem
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#612F12]/22 text-[#612F12] hover:bg-[#F5E5D8]"
            aria-label="Fermer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 px-6 py-6">
          {preparedUrl ? (
            <div className="flex flex-col gap-6 py-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-sm bg-[#6E6002] text-[#F5E5D8]">
                <Check className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-display text-2xl font-semibold text-[#612F12]">
                  Votre demande est prête
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#612F12]/85">
                  Votre message pour <strong>{quantity} × {product.name}</strong> est
                  préparé. Envoyez-le directement sur WhatsApp pour confirmer le tarif et
                  la livraison.
                </p>
              </div>
              <a
                href={preparedUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-kl inline-flex w-full items-center justify-center gap-2.5 rounded-sm bg-[#6E6002] px-6 py-3.5 text-sm font-medium text-[#F5E5D8] hover:bg-[#584c02]"
              >
                <MessageCircle className="h-4 w-4" />
                Envoyer sur WhatsApp
              </a>
              <button
                type="button"
                onClick={() => setPreparedUrl(null)}
                className="btn-kl w-full rounded-sm border border-[#612F12]/25 px-6 py-3 text-sm font-medium text-[#612F12] hover:bg-[#F5E5D8]"
              >
                Modifier ma demande
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate>
              <div className="flex flex-col gap-2.5">
                <label className="text-xs font-medium text-[#612F12]">
                  Produit souhaité
                </label>
                {PRODUCTS.map((item) => {
                  const active = item.id === selectedId;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedId(item.id)}
                      className={`btn-kl flex items-center justify-between gap-3 rounded-sm border p-3 text-left ${
                        active
                          ? 'border-[#6E6002] bg-[#F5E5D8]'
                          : 'border-[#612F12]/16 bg-transparent hover:border-[#612F12]/40'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="h-12 w-12 shrink-0 rounded-sm object-cover"
                          referrerPolicy="no-referrer"
                        />
                        <div>
                          <p className="text-sm font-medium text-[#612F12]">{item.name}</p>
                          <p className="text-xs text-[#612F12]/70">{item.format}</p>
                        </div>
                      </div>
                      <span className="shrink-0 text-xs font-medium text-[#6E6002]">
                        {formatOptionalPrice(item.priceFcfa)}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center justify-between border-y border-[#612F12]/14 py-4">
                <span className="text-sm font-medium text-[#612F12]">Quantité</span>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-[#612F12]/22 hover:bg-[#F5E5D8]"
                    aria-label="Diminuer la quantité"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="w-8 text-center text-sm font-medium tabular-nums">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-[#612F12]/22 hover:bg-[#F5E5D8]"
                    aria-label="Augmenter la quantité"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="flex flex-col gap-3.5">
                <div>
                  <label htmlFor="kl-name" className="mb-1 block text-xs font-medium">
                    Nom complet
                  </label>
                  <input
                    id="kl-name"
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Ex. Fatou Ndiaye"
                    className="w-full rounded-sm border border-[#612F12]/25 bg-white px-3.5 py-2.5 text-sm text-[#612F12] focus:border-[#6E6002] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="kl-phone" className="mb-1 block text-xs font-medium">
                    Téléphone (WhatsApp)
                  </label>
                  <input
                    id="kl-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+221 77 000 00 00"
                    className="w-full rounded-sm border border-[#612F12]/25 bg-white px-3.5 py-2.5 text-sm tabular-nums text-[#612F12] focus:border-[#6E6002] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="kl-location" className="mb-1 block text-xs font-medium">
                    Ville et quartier
                  </label>
                  <input
                    id="kl-location"
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="Ex. Tambacounda ou Dakar"
                    className="w-full rounded-sm border border-[#612F12]/25 bg-white px-3.5 py-2.5 text-sm text-[#612F12] focus:border-[#6E6002] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="kl-msg" className="mb-1 block text-xs font-medium">
                    Message (facultatif)
                  </label>
                  <textarea
                    id="kl-msg"
                    rows={2}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Précisez une demande particulière…"
                    className="w-full resize-none rounded-sm border border-[#612F12]/25 bg-white px-3.5 py-2.5 text-sm text-[#612F12] focus:border-[#6E6002] focus:outline-none"
                  />
                </div>
              </div>

              {errorMsg && (
                <p
                  role="alert"
                  className="rounded-sm border border-[#612F12]/35 bg-[#612F12]/8 px-3.5 py-2.5 text-xs font-medium text-[#612F12]"
                >
                  {errorMsg}
                </p>
              )}

              <button
                type="submit"
                className="btn-kl mt-2 inline-flex w-full items-center justify-center gap-2.5 rounded-sm bg-[#6E6002] px-6 py-3.5 text-sm font-medium text-[#F5E5D8] hover:bg-[#584c02]"
              >
                <MessageCircle className="h-4 w-4" />
                Préparer ma commande WhatsApp
              </button>
              <p className="text-center text-[11px] text-[#612F12]/70">
                Les tarifs et modalités de livraison sont confirmés directement sur
                WhatsApp.
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
