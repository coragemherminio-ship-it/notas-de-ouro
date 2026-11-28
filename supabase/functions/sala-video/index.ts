// Entrada em salas de videochamada (Daily). Instalar no projeto Notas de Ouro:
//   Edge Functions > nova função "sala-video" > colar este código > Deploy
//   Secrets: DAILY_API_KEY  (chave da conta em daily.co)
// Só deixa entrar quem tem sessão e acesso à sala (a base de dados decide). Dono e moderadores entram como "owner" (podem silenciar e expulsar).
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const CORS = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type", "Content-Type": "application/json" };
const DAILY = "https://api.daily.co/v1";

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  const resp = (o: unknown, s = 200) => new Response(JSON.stringify(o), { status: s, headers: CORS });
  try {
    const key = Deno.env.get("DAILY_API_KEY");
    if (!key) return resp({ erro: "indisponivel" }, 503);
    const url = Deno.env.get("SUPABASE_URL")!, anon = Deno.env.get("SUPABASE_ANON_KEY")!, srv = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const user = createClient(url, anon, { global: { headers: { Authorization: req.headers.get("Authorization") ?? "" } } });
    const { data: u } = await user.auth.getUser();
    if (!u?.user) return resp({ erro: "sessao" }, 401);
    const adm = createClient(url, srv);

    const { data: cfg } = await adm.from("config_site").select("valor").eq("chave", "salas_ativas").maybeSingle();
    if (cfg && (cfg.valor === false || cfg.valor === "false")) return resp({ erro: "desligado" }, 503);

    const { sala_id } = await req.json();
    // a leitura com o utilizador passa pelas regras de acesso (professores, ocultas, etc.)
    const { data: s } = await user.from("salas").select("*").eq("id", sala_id).maybeSingle();
    if (!s) return resp({ erro: "sem_acesso" }, 403);
    if (s.estado !== "aberta") return resp({ erro: "encerrada" }, 410);

    const { data: perf } = await adm.from("profiles").select("nome,papel,suspenso").eq("id", u.user.id).maybeSingle();
    if (!perf || perf.suspenso) return resp({ erro: "suspenso" }, 403);
    const mod = perf.papel === "admin" || perf.papel === "moderador";
    const dono = s.dono === u.user.id;

    const ini = new Date(s.inicio).getTime(), fim = ini + s.duracao_min * 60000, agora = Date.now();
    if (agora < ini - 10 * 60000 && !dono && !mod) return resp({ erro: "cedo", inicio: s.inicio }, 425);
    if (agora > fim + 30 * 60000 && !mod) return resp({ erro: "terminada" }, 410);

    const nome = "ndo-" + String(s.id).replace(/-/g, "").slice(0, 16);
    const exp = Math.floor(Math.max(fim, agora) / 1000) + 30 * 60;
    const H = { Authorization: `Bearer ${key}`, "Content-Type": "application/json" };
    let sala = await fetch(`${DAILY}/rooms/${nome}`, { headers: H }).then((r) => (r.ok ? r.json() : null));
    if (!sala) {
      const c = await fetch(`${DAILY}/rooms`, {
        method: "POST", headers: H,
        body: JSON.stringify({ name: nome, privacy: "private", properties: { exp, max_participants: s.max_pessoas, enable_chat: true, enable_screenshare: true, enable_knocking: false, enable_prejoin_ui: true, eject_at_room_exp: true, lang: "pt" } }),
      });
      if (!c.ok) return resp({ erro: "video" }, 502);
      sala = await c.json();
    }
    const t = await fetch(`${DAILY}/meeting-tokens`, {
      method: "POST", headers: H,
      body: JSON.stringify({ properties: { room_name: nome, user_name: String(perf.nome ?? "Músico").slice(0, 40), user_id: u.user.id, is_owner: dono || mod, exp, enable_screenshare: true, start_video_off: false, start_audio_off: false } }),
    });
    if (!t.ok) return resp({ erro: "video" }, 502);
    const tok = await t.json();
    return resp({ url: sala.url, token: tok.token, dono: dono || mod });
  } catch (_e) {
    return resp({ erro: "interno" }, 500);
  }
});
