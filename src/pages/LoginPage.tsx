import { useState, type FormEvent } from 'react'; // Adicionado FormEvent para tipagem
import { supabase } from '@/lib/supabase';
import { toast } from 'sonner';
import { Link } from 'react-router-dom'; 
import { Mail, Lock, LogIn, Loader2 } from 'lucide-react'; 

export function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      toast.error("Erro ao entrar: " + error.message);
    } else {
      toast.success("Bem-vindo de volta!");
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-primary/10 blur-[80px] md:blur-[120px] rounded-full -z-10" />

      {/* Card de Login Responsivo */}
      <div className="w-full max-w-md bg-surface border border-border p-6 md:p-10 rounded-[2rem] shadow-2xl animate-in fade-in zoom-in duration-500">
        
        <div className="text-center mb-8">
          <div className="w-14 h-14 bg-primary rounded-2xl flex items-center justify-center mx-auto mb-5 shadow-lg shadow-primary/30 border border-primary/20">
            <span className="text-white font-black text-2xl">P</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-bold font-sora text-text-main tracking-tight">Acesse o Pulse Admin</h1>
          <p className="text-text-secondary text-xs md:text-sm mt-2 font-medium">Digite suas credenciais para continuar</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div className="space-y-1.5">
            <label className="text-[11px] md:text-xs font-bold uppercase tracking-widest text-text-secondary ml-1">E-mail</label>
            <div className="relative group">
              <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-secondary group-focus-within:text-primary transition-colors">
                <Mail size={18} />
              </div>
              <input
                type="email"
                required
                className="w-full bg-card border border-border rounded-2xl py-3.5 pl-11 pr-4 text-sm text-text-main outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary/50 transition-all placeholder:text-text-secondary/40"
                placeholder="exemplo@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-[11px] md:text-xs font-bold uppercase tracking-widest text-text-secondary ml-1">Senha</label>
            <div className="relative group">
              <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-secondary group-focus-within:text-primary transition-colors">
                <Lock size={18} />
              </div>
              <input
                type="password"
                required
                className="w-full bg-card border border-border rounded-2xl py-3.5 pl-11 pr-4 text-sm text-text-main outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary/50 transition-all placeholder:text-text-secondary/40"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-4 rounded-2xl transition-all shadow-lg shadow-primary/20 flex items-center justify-center gap-3 active:scale-[0.98] disabled:opacity-50 disabled:active:scale-100"
          >
            {loading ? (
              <>
                <Loader2 className="animate-spin" size={20} />
                <span className="text-sm">Autenticando...</span>
              </>
            ) : (
              <>
                <LogIn size={20} />
                <span className="text-sm">Entrar no sistema</span>
              </>
            )}
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-border/50 text-center">
          <p className="text-xs md:text-sm text-text-secondary">
            Não tem uma conta?{' '}
            <Link to="/cadastro" className="text-primary font-bold hover:underline underline-offset-4 decoration-primary/30 transition-all">
              Crie uma agora
            </Link>
          </p>
          
          <p className="text-[9px] uppercase tracking-[0.2em] font-black text-text-secondary/30 mt-8">
            Pulse Admin &bull; Professional Edition
          </p>
        </div>
      </div>
    </div>
  );
}