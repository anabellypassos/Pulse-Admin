import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { toast } from 'sonner';
import { User, Save, ShieldCheck, Loader2 } from 'lucide-react'; 

export function SettingsPage() {
  const [name, setName] = useState('');
  const [isDataLoading, setIsDataLoading] = useState(true); 
  const [isUpdating, setIsUpdating] = useState(false);

  useEffect(() => {
    async function loadProfile() {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        const { data } = await supabase.from('profiles').select('full_name').eq('id', user.id).single();
        if (data) setName(data.full_name);
      }
      setIsDataLoading(false); 
    }
    loadProfile();
  }, []);

  const handleUpdate = async () => {
    setIsUpdating(true);
    const { data: { user } } = await supabase.auth.getUser();
    const { error } = await supabase.from('profiles').update({ full_name: name }).eq('id', user?.id);

    if (error) {
      toast.error("Erro ao atualizar");
    } else {
      toast.success("Perfil atualizado com sucesso!");
    }
    setIsUpdating(false);
  };

  if (isDataLoading) return <div className="p-8 text-text-secondary animate-pulse">Carregando configurações...</div>;

  return (
    <div className="max-w-2xl space-y-6">
      <h1 className="text-3xl font-bold font-sora text-text-main">Configurações</h1>
      
      <div className="bg-surface border border-border p-8 rounded-3xl space-y-6">
        <div className="space-y-2">
          <label className="text-sm font-medium text-text-secondary">Seu Nome</label>
          <div className="relative">
            <User className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary" size={18} />
            <input 
              className="w-full bg-card border border-border rounded-xl py-3 pl-10 pr-4 text-white outline-none focus:ring-2 focus:ring-primary/50"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Digite seu nome"
            />
          </div>
        </div>

        <button 
          onClick={handleUpdate}
          disabled={isUpdating}
          className="bg-primary text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:brightness-110 transition-all disabled:opacity-50"
        >
          {isUpdating ? <Loader2 className="animate-spin" size={18} /> : <Save size={18} />}
          Salvar Alterações
        </button>
      </div>

      <div className="bg-blue-500/5 border border-blue-500/20 p-4 rounded-2xl flex gap-3 text-blue-400">
        <ShieldCheck size={20} className="shrink-0" />
        <p className="text-xs">Sua conta está protegida por criptografia de ponta a ponta via Supabase Auth.</p>
      </div>
    </div>
  );
}