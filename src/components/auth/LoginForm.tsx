import React, { useState } from 'react';
import InputField from './InputField';
import { useAuthContext } from '../../context/AuthContext';
import { KNOWN_EMAILS } from '../../services/AuthService';

type Side = 'bryan' | 'amanda';

interface FormState {
  email: string;
  password: string;
}

interface FieldErrors {
  email?: string;
  password?: string;
}

const EMPTY: FormState = { email: '', password: '' };

function validate(form: FormState): FieldErrors {
  const errs: FieldErrors = {};
  if (!form.email.trim()) errs.email = 'Informe o e-mail.';
  if (!form.password)     errs.password = 'Informe a senha.';
  return errs;
}

const LoginForm: React.FC = () => {
  const { login, resetPassword, loading, error, clearError } = useAuthContext();

  const [bryan,       setBryan]       = useState<FormState>(EMPTY);
  const [amanda,      setAmanda]      = useState<FormState>(EMPTY);
  const [bryanErrors, setBryanErrors] = useState<FieldErrors>({});
  const [amandaErrors,setAmandaErrors]= useState<FieldErrors>({});
  const [activeSide,  setActiveSide]  = useState<Side | null>(null);

  const handleChange = (side: Side, field: keyof FormState, value: string) => {
    clearError();
    setActiveSide(side);
    if (side === 'bryan') {
      setBryan((p)  => ({ ...p, [field]: value }));
      setBryanErrors({});
    } else {
      setAmanda((p) => ({ ...p, [field]: value }));
      setAmandaErrors({});
    }
  };

  const resolveSide = (): Side | null => {
    if (activeSide) return activeSide;
    if (bryan.email.trim()  || bryan.password)  return 'bryan';
    if (amanda.email.trim() || amanda.password) return 'amanda';
    return null;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const side = resolveSide();

    if (!side) {
      setBryanErrors( { email: 'Preencha um dos lados para entrar.' });
      setAmandaErrors({ email: 'Preencha um dos lados para entrar.' });
      return;
    }

    const form      = side === 'bryan' ? bryan   : amanda;
    const setErrors = side === 'bryan' ? setBryanErrors : setAmandaErrors;

    const fieldErrs = validate(form);
    if (Object.keys(fieldErrs).length > 0) {
      setErrors(fieldErrs);
      return;
    }

    await login(form.email.trim(), form.password);
  };

  const handleResetPassword = async (side: Side) => {
    const typed    = side === 'bryan' ? bryan.email.trim() : amanda.email.trim();
    const fallback = KNOWN_EMAILS[side];
    const target   = typed || fallback;
    await resetPassword(target);
    window.alert(`Link de redefinição enviado para ${target}.`);
  };

  return (
    <form onSubmit={handleSubmit} noValidate>

      {/* Two-column inputs */}
      <div className="grid grid-cols-2 gap-5 mb-5">

        {/* Bryan — cyan */}
        <div className="flex flex-col gap-3">
          <InputField
            id="bryan-email"
            label="E-mail do Bryan"
            type="email"
            value={bryan.email}
            placeholder="Usuário do Bryan"
            variant="cyan"
            error={bryanErrors.email}
            onChange={(v) => handleChange('bryan', 'email', v)}
          />
          <InputField
            id="bryan-password"
            label="Senha do Bryan"
            type="password"
            value={bryan.password}
            placeholder="Senha do Bryan"
            variant="cyan"
            error={bryanErrors.password}
            onChange={(v) => handleChange('bryan', 'password', v)}
          />
        </div>

        {/* Amanda — pink */}
        <div className="flex flex-col gap-3">
          <InputField
            id="amanda-email"
            label="E-mail da Amanda"
            type="email"
            value={amanda.email}
            placeholder="Usuário da Amanda"
            variant="pink"
            error={amandaErrors.email}
            onChange={(v) => handleChange('amanda', 'email', v)}
          />
          <InputField
            id="amanda-password"
            label="Senha da Amanda"
            type="password"
            value={amanda.password}
            placeholder="Senha da Amanda"
            variant="pink"
            error={amandaErrors.password}
            onChange={(v) => handleChange('amanda', 'password', v)}
          />
        </div>
      </div>

      {/* Firebase auth error */}
      {error && (
        <p className="font-pixel text-[9px] text-red-400 text-center mb-3">
          {error}
        </p>
      )}

      {/* Submit */}
      <button
        type="submit"
        disabled={loading}
        className="btn-enter w-full font-pixel tracking-[0.3em] mb-6 disabled:opacity-50 disabled:cursor-not-allowed group relative overflow-hidden"
        style={{ padding: '20px 0' }}
      >
        <span className="relative z-10 text-transparent bg-clip-text bg-gradient-to-b from-yellow-200 to-yellow-500 drop-shadow-[0_0_8px_rgba(234,179,8,0.5)] text-lg">
          {loading ? 'ENTRANDO...' : 'ENTRAR'}
        </span>
      </button>

      {/* Password reset links — below the button, mirroring each side */}
      <div className="grid grid-cols-2 gap-4">
        <button
          type="button"
          className="font-pixel text-[9px] text-cyan-400 hover:text-cyan-200 underline text-left transition-colors"
          onClick={() => handleResetPassword('bryan')}
        >
          Esqueceu a senha do Bryan?
        </button>
        <button
          type="button"
          className="font-pixel text-[9px] text-pink-400 hover:text-pink-200 underline text-right transition-colors"
          onClick={() => handleResetPassword('amanda')}
        >
          Esqueceu a senha da Amanda?
        </button>
      </div>

    </form>
  );
};

export default LoginForm;
