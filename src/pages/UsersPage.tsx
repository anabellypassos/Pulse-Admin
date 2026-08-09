import { useState } from 'react';
import { useUsers, type UserProfile } from '@/hooks/useUsers';
import { 
  User, 
  ShieldCheck, 
  MoreHorizontal, 
  Mail, 
  UserPlus, 
  Users as UsersIcon,
  Loader2 
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

export function UsersPage() {
  const { data: users, isLoading } = useUsers();
  const [inviteOpen, setInviteOpen] = useState(false);

  const roleStyles: Record<string, string> = {
    admin: "bg-danger/10 text-danger border-danger/20",
    editor: "bg-secondary/10 text-secondary border-secondary/20",
    user: "bg-success/10 text-success border-success/20",
  };

  const handleInviteDemo = () => {
    toast.info("Convite por e-mail integrado ao Supabase Auth em breve.");
    setInviteOpen(false);
  };

  if (isLoading) {
    return (
      <div className="h-[60vh] flex flex-col items-center justify-center gap-4 text-text-secondary">
        <Loader2 className="animate-spin text-primary" size={36} />
        <p className="text-sm font-medium animate-pulse">Sincronizando equipe...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold font-sora text-text-main flex items-center gap-2.5">
            <UsersIcon className="text-primary" size={28} />
            Equipe
          </h1>
          <p className="text-text-secondary text-sm mt-1">
            Gerencie permissões e membros com acesso à plataforma.
          </p>
        </div>

        <button 
          onClick={handleInviteDemo}
          className="bg-primary text-white px-4 py-2.5 rounded-xl font-bold hover:brightness-110 active:scale-95 transition-all text-sm flex items-center justify-center gap-2 shadow-lg shadow-primary/20 shrink-0"
        >
          <UserPlus size={16} />
          Convidar Membro
        </button>
      </div>

      <div className="bg-surface border border-border rounded-2xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[580px]">
            <thead className="bg-background/50 text-text-secondary text-[10px] uppercase font-black tracking-widest border-b border-border">
              <tr>
                <th className="px-6 py-4">Usuário</th>
                <th className="px-6 py-4">Acesso</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {users && users.length > 0 ? (
                users.map((profile: UserProfile) => (
                  <tr key={profile.id} className="hover:bg-card/30 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center text-primary shrink-0">
                          {profile.avatar_url ? (
                            <img 
                              src={profile.avatar_url} 
                              alt={profile.full_name || ''} 
                              className="w-full h-full rounded-full object-cover" 
                            />
                          ) : (
                            <User size={20} />
                          )}
                        </div>
                        <div className="min-w-0">
                          <p className="font-semibold text-text-main truncate">
                            {profile.full_name || 'Usuário sem nome'}
                          </p>
                          <p className="text-xs text-text-secondary flex items-center gap-1 font-mono">
                            <Mail size={12} className="shrink-0" /> 
                            ID: {profile.id.slice(0, 8)}...
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={cn(
                        "px-3 py-1 rounded-full text-[10px] font-bold uppercase border",
                        roleStyles[profile.role] || roleStyles.user
                      )}>
                        {profile.role || 'user'}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm whitespace-nowrap">
                      <div className="inline-flex items-center gap-2 text-success bg-success/5 border border-success/20 px-2.5 py-1 rounded-full text-xs font-semibold">
                        <div className="w-1.5 h-1.5 rounded-full bg-success animate-pulse" />
                        Ativo
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button 
                        onClick={() => toast.info("Edição de cargo via modal futura")}
                        className="p-2 text-text-secondary hover:text-white hover:bg-card rounded-lg transition-colors"
                        title="Opções do usuário"
                      >
                        <MoreHorizontal size={18} />
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={4} className="px-6 py-16 text-center">
                    <div className="max-w-xs mx-auto space-y-2">
                      <div className="w-12 h-12 rounded-2xl bg-card border border-border flex items-center justify-center mx-auto text-text-secondary">
                        <UsersIcon size={24} />
                      </div>
                      <p className="font-semibold text-text-main">Nenhum membro listado</p>
                      <p className="text-xs text-text-secondary">
                        Assim que novos usuários criarem conta no Auth do Supabase, aparecerão aqui.
                      </p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <div className="bg-card/50 border border-border p-4 sm:p-5 rounded-2xl flex items-start gap-3.5">
        <div className="p-2 rounded-xl bg-primary/10 text-primary shrink-0 mt-0.5">
          <ShieldCheck size={20} />
        </div>
        <div className="space-y-1">
          <h4 className="text-sm font-bold text-text-main">Controle de Segurança RLS</h4>
          <p className="text-xs text-text-secondary leading-relaxed">
            Apenas administradores podem alterar cargos ou remover membros. Os dados exibidos refletem a tabela <code className="text-primary font-mono bg-primary/5 px-1.5 py-0.5 rounded">profiles</code> vinculada ao Supabase Auth.
          </p>
        </div>
      </div>
    </div>
  );
}