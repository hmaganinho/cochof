interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ContactModal({ isOpen, onClose }: ContactModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 transform animate-in">
        <div className="text-center">
          <div className="mx-auto w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mb-4">
            <svg className="w-8 h-8 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>

          <h3 className="text-2xl text-gray-900 mb-3">
            Obrigado pelo Seu Contacto!
          </h3>

          <p className="text-gray-600 mb-4 leading-relaxed">
            A sua mensagem foi enviada com sucesso. Agradecemos o seu interesse em contribuir para um futuro mais sustentável.
          </p>

          <div className="bg-gradient-to-r from-emerald-50 to-teal-50 rounded-xl p-4 mb-6 border border-emerald-200">
            <p className="text-emerald-800 flex items-center justify-center gap-2">
              <span className="text-2xl">🌱</span>
              <span>Juntos fazemos a diferença pela natureza!</span>
            </p>
          </div>

          <button
            onClick={onClose}
            className="w-full bg-emerald-600 text-white py-3 rounded-lg hover:bg-emerald-700 transition-all duration-200 shadow-lg hover:shadow-xl"
          >
            Fechar
          </button>
        </div>
      </div>
    </div>
  );
}
