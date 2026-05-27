import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../auth/AuthContext';

const GoogleIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05" />
    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
  </svg>
);

export default function LoginPage() {
  const { isAuthenticated, login } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/dashboard', { replace: true });
    }
  }, [isAuthenticated, navigate]);

  return (
    <div className="min-h-screen grid grid-cols-12">

      {/* Lado esquerdo — Login */}
      <div className="col-span-12 lg:col-span-3 flex flex-col justify-between bg-white px-10 py-12 shadow-xl z-10">

        {/* Logo Moderna */}
        <div className="flex items-center gap-3">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center p-2 shadow-md flex-shrink-0"
            style={{ backgroundImage: 'linear-gradient(to right top, #0109dc, #0041f1, #0086ff)' }}
          >
            <img src="/logo/moderna-white.png" alt="Moderna" className="w-full h-full object-contain" />
          </div>
          <span className="text-gray-800 font-bold text-lg tracking-tight">Moderna</span>
        </div>

        {/* Formulário central */}
        <div className="flex-1 flex flex-col justify-center py-12">

          {/* Título */}
          <div className="mb-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-50 border border-green-200 mb-4">
              <span className="text-sm leading-none">📊</span>
              <span className="text-green-700 text-xs font-semibold tracking-wide uppercase">
                Resultados do RH
              </span>
            </div>

            <h1 className="text-3xl font-bold text-gray-900 leading-tight">
              Moderna <span className="text-blue-600">RH</span>
            </h1>

            <p className="text-gray-500 text-sm mt-3 leading-relaxed">
              Acesse os resultados e indicadores de RH da Moderna de forma rápida e segura.
            </p>
          </div>

          {/* Divisor */}
          <div className="flex items-center gap-3 mb-6">
            <div className="flex-1 h-px bg-gray-200" />
            <span className="text-gray-400 text-xs">Acesse sua conta</span>
            <div className="flex-1 h-px bg-gray-200" />
          </div>

          {/* Botão Google */}
          <button
            onClick={login}
            className="w-full flex items-center justify-center gap-3 bg-white hover:bg-gray-50 text-gray-700 font-semibold py-3.5 px-6 rounded-xl transition-all duration-200 shadow-sm hover:shadow-md active:scale-[0.98] select-none border border-gray-200 cursor-pointer"
          >
            <GoogleIcon />
            Entrar com Google
          </button>

          {/* Info segurança */}
          <p className="text-center text-gray-400 text-xs mt-4 flex items-center justify-center gap-1.5">
            <svg className="w-3.5 h-3.5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
            Login seguro via conta Moderna
          </p>
        </div>

        {/* Rodapé */}
        <p className="text-gray-400 text-xs text-center">
          © 2026 Moderna Tecnologia · Todos os direitos reservados
        </p>
      </div>

      {/* Lado direito — Imagem */}
      <div className="hidden lg:block lg:col-span-9 relative overflow-hidden">
        <img
          src="/image-bg.png"
          alt="Moderna RH"
          className="w-full h-full object-cover"
        />

        {/* Overlay suave */}
        <div className="absolute inset-0 bg-gradient-to-r from-white/20 via-transparent to-transparent pointer-events-none" />

        {/* Badge flutuante */}
        <div className="absolute bottom-10 left-10 right-10">
          <div className="inline-flex items-center gap-3 bg-white/90 backdrop-blur-sm px-5 py-3 rounded-2xl shadow-lg border border-white/60">
            <span className="text-2xl">📊</span>
            <div>
              <p className="text-gray-900 font-bold text-sm leading-none">Resultados do RH</p>
              <p className="text-gray-500 text-xs mt-0.5">Indicadores e relatórios da Moderna</p>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}
