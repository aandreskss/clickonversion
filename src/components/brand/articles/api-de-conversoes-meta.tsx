import Link from "next/link"
import { waLink } from "@/lib/whatsapp"

// Portuguese (pt-BR) version of api-conversiones-meta.tsx — keep both in sync.

export const TOC = [
  { id: "resumo", label: "Resumo" },
  { id: "o-que-e", label: "O que é a API de Conversões?" },
  { id: "por-que", label: "Por que o pixel não basta?" },
  { id: "diferencas", label: "Pixel vs. API: diferenças" },
  { id: "formas", label: "3 formas de instalar" },
  { id: "passo-a-passo", label: "Como configurar passo a passo" },
  { id: "duplicados", label: "Como evitar eventos duplicados" },
  { id: "qualidade", label: "Quais dados enviar" },
  { id: "fora-do-site", label: "Vendas fora do site" },
  { id: "verificar", label: "Como verificar se funciona" },
  { id: "faq", label: "Perguntas frequentes" },
]

export const FAQS = [
  { q: "A API de Conversões substitui o pixel?", a: "Não. O recomendado é usar os dois juntos e desduplicar os eventos." },
  { q: "Preciso saber programar?", a: "Nem sempre. Se o seu site está em uma plataforma com integração oficial, você ativa pelo painel dela. Para sites sob medida ou CRM é preciso uma configuração técnica." },
  { q: "Posso enviar vendas fechadas pelo WhatsApp?", a: "Sim. Se você registra essas vendas em um CRM, pode enviá-las à Meta como eventos para que seus anúncios aprendam com vendas reais." },
  { q: "O que é o Gateway da API de Conversões?", a: "É uma opção da Meta que você instala na sua própria nuvem e que reenvia os eventos do pixel pelo servidor, sem programar. Configura em horas e se atualiza sozinho, mas só envia eventos para a Meta." },
  { q: "Qual pontuação de qualidade de correspondência devo buscar?", a: "A Meta recomenda uma qualidade de correspondência de eventos de 6 ou mais, de 10. Ela sobe quando você envia e-mail e telefone criptografados, external_id e os parâmetros fbp e fbc." },
  { q: "É seguro enviar dados dos meus clientes?", a: "Os dados pessoais são enviados criptografados com SHA-256. Mesmo assim, informe na sua política de privacidade quais dados você compartilha e respeite o consentimento dos usuários." },
]

const METHODS = [
  ["Integração da plataforma", "Shopify, WooCommerce e outras plataformas com integração oficial", "Baixo", "Limitado ao que a integração oferece"],
  ["Gateway", "Sites sem integração que não querem programar", "Baixo: instala na sua nuvem", "Médio, e só envia para a Meta"],
  ["Integração direta", "Sites sob medida, CRM, apps e vendas offline", "Alto: exige desenvolvimento", "Total sobre cada evento e dado"],
]

const STEPS = [
  ["Confira seu pixel no Gerenciador de Eventos", "Acesse o Meta Business Suite › Gerenciador de Eventos e confirme que seu pixel (ou conjunto de dados) existe e recebe eventos."],
  ["Escolha como conectar", "Se você usa Shopify, WooCommerce ou outra plataforma compatível, ative a integração do parceiro. Se não, use o Gateway da API de Conversões ou uma integração própria no seu servidor."],
  ["Gere o token de acesso", "Nas configurações do pixel, na seção da API de Conversões, gere o token. Guarde-o no servidor, nunca no código público do site."],
  ["Envie os eventos com dados do cliente", "Cada evento deve levar informações que ajudem a Meta a reconhecer a pessoa: e-mail e telefone criptografados com SHA-256, IP, navegador e os identificadores de clique da Meta quando existirem."],
  ["Configure a desduplicação", "Use o mesmo ID de evento no pixel e no servidor. Explicamos abaixo."],
  ["Teste antes de dar por concluído", "Use a ferramenta de teste de eventos e revise a qualidade de correspondência dos eventos."],
]

const ROWS = [
  ["Onde funciona", "No navegador", "No seu servidor ou CRM"],
  ["Bloqueadores", "Afetam", "Não afetam"],
  ["Eventos fora do site", "Não", "Sim: CRM, vendas fechadas, leads qualificados"],
  ["Instalação", "Simples", "Exige configuração técnica"],
]

export function ApiDeConversoesMeta() {
  return (
    <div lang="pt-BR">
      <div id="resumo" style={{ background: "#D3F2E3", border: "1.5px solid #010E25", borderRadius: 26, padding: "26px 28px", scrollMarginTop: 110 }}>
        <span className="ck-mono" style={{ fontSize: 13, letterSpacing: ".08em", color: "#1F6B42" }}>RESUMO</span>
        <ul className="ck-bul" style={{ marginTop: 12 }}>
          <li>A <strong>API de Conversões</strong> envia os eventos do seu negócio para a Meta <strong>a partir do seu servidor</strong>, não do navegador.</li>
          <li>Ela não substitui o pixel: a Meta recomenda usar <strong>os dois juntos</strong> para perder menos dados.</li>
          <li>Para não contar duas vezes a mesma venda, os dois devem enviar o mesmo <strong>nome de evento e o mesmo ID de evento</strong>.</li>
          <li>Pode ser instalada com integrações (Shopify, WooCommerce e outras), com o Gateway ou com uma integração própria.</li>
          <li>Para funcionar bem, busque uma <strong>qualidade de correspondência de 6 ou mais</strong>.</li>
        </ul>
      </div>
      <p lang="es" style={{ fontSize: 15, color: "#5A6178" }}>🇪🇸 <Link href="/blog/api-de-conversiones-meta">Leer esta guía en español</Link></p>

      <h2 id="o-que-e">O que é a API de Conversões da Meta?</h2>
      <p>A API de Conversões (em inglês, <em>Conversions API</em> ou CAPI) é uma conexão direta entre o seu servidor, a sua loja ou o seu CRM e a Meta. Sempre que algo importante acontece no seu negócio, como uma compra, um cadastro ou um lead, o seu sistema avisa a Meta sem depender do navegador do cliente.</p>
      <p>Com esses dados, a Meta consegue atribuir melhor os resultados a cada anúncio e otimizar as campanhas para encontrar mais pessoas parecidas com as que de fato compram.</p>

      <h2 id="por-que">Por que o pixel não basta?</h2>
      <p>O pixel da Meta é um código que roda no navegador. Isso o torna fácil de instalar, mas também frágil. Há eventos que nunca chegam por causa de:</p>
      <ul className="ck-bul">
        <li>Bloqueadores de anúncios e extensões de privacidade.</li>
        <li>Navegadores que limitam cookies, como o Safari.</li>
        <li>As permissões de rastreamento no iPhone desde o iOS 14.5.</li>
        <li>Pessoas que fecham a página antes de o pixel carregar.</li>
      </ul>
      <p>Cada evento perdido é uma venda que seus anúncios não enxergam. E se não enxergam, não aprendem com ela.</p>

      <h2 id="diferencas">Pixel vs. API de Conversões: diferenças</h2>
      <div style={{ marginTop: 22, overflowX: "auto", border: "1.5px solid #010E25", borderRadius: 22, background: "#fff" }}>
        <table style={{ width: "100%", minWidth: 520, borderCollapse: "collapse", fontSize: 16 }}>
          <thead><tr style={{ background: "#010E25", color: "#fff", textAlign: "left" }}><th scope="col" style={{ padding: "14px 18px" }} /><th scope="col" style={{ padding: "14px 18px", fontWeight: 600 }}>Pixel</th><th scope="col" style={{ padding: "14px 18px", fontWeight: 600 }}>API de Conversões</th></tr></thead>
          <tbody>
            {ROWS.map(([h, a, b]) => (
              <tr key={h}>
                <th scope="row" style={{ padding: "14px 18px", textAlign: "left", fontWeight: 600, borderTop: "1px solid rgba(1,14,37,.1)" }}>{h}</th>
                <td style={{ padding: "14px 18px", borderTop: "1px solid rgba(1,14,37,.1)" }}>{a}</td>
                <td style={{ padding: "14px 18px", borderTop: "1px solid rgba(1,14,37,.1)" }}>{b}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 id="formas">3 formas de instalar a API de Conversões</h2>
      <p>Nem toda empresa precisa de um programador. Dependendo de onde está o seu site, há três caminhos:</p>
      <div style={{ marginTop: 22, overflowX: "auto", border: "1.5px solid #010E25", borderRadius: 22, background: "#fff" }}>
        <table style={{ width: "100%", minWidth: 600, borderCollapse: "collapse", fontSize: 15 }}>
          <thead><tr style={{ background: "#010E25", color: "#fff", textAlign: "left" }}>
            <th scope="col" style={{ padding: "14px 16px", fontWeight: 600 }}>Forma</th>
            <th scope="col" style={{ padding: "14px 16px", fontWeight: 600 }}>Ideal para</th>
            <th scope="col" style={{ padding: "14px 16px", fontWeight: 600 }}>Esforço</th>
            <th scope="col" style={{ padding: "14px 16px", fontWeight: 600 }}>Controle</th>
          </tr></thead>
          <tbody>
            {METHODS.map(([a, b, c, d]) => (
              <tr key={a}>
                <th scope="row" style={{ padding: "14px 16px", textAlign: "left", fontWeight: 600, borderTop: "1px solid rgba(1,14,37,.1)" }}>{a}</th>
                <td style={{ padding: "14px 16px", borderTop: "1px solid rgba(1,14,37,.1)" }}>{b}</td>
                <td style={{ padding: "14px 16px", borderTop: "1px solid rgba(1,14,37,.1)" }}>{c}</td>
                <td style={{ padding: "14px 16px", borderTop: "1px solid rgba(1,14,37,.1)" }}>{d}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 id="passo-a-passo">Como configurar a API de Conversões passo a passo</h2>
      <ol style={{ listStyle: "none", margin: "22px 0 0", padding: 0, display: "flex", flexDirection: "column", gap: 12 }}>
        {STEPS.map(([t, d], i) => (
          <li key={t} className="ck-lift" style={{ display: "flex", gap: 18, background: "#fff", border: "1.5px solid rgba(1,14,37,.12)", borderRadius: 22, padding: "20px 22px" }}>
            <span style={{ flex: "none", width: 44, height: 44, borderRadius: "50%", background: "#010E25", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 18 }}>{i + 1}</span>
            <div><h3 style={{ margin: 0, fontSize: 20 }}>{t}</h3><p style={{ marginTop: 6, fontSize: 16 }}>{d}</p></div>
          </li>
        ))}
      </ol>

      <h2 id="duplicados">Como evitar eventos duplicados</h2>
      <p>Se o pixel e o servidor enviam a mesma compra, a Meta pode contá-la duas vezes. Para evitar isso, os dois devem enviar o <strong>mesmo nome de evento</strong> (por exemplo, <code className="ck-mono" style={{ fontSize: 15 }}>Purchase</code>) e o <strong>mesmo ID de evento</strong>. A Meta os reconhece como um só.</p>
      <div style={{ marginTop: 22, background: "#010E25", color: "#fff", borderRadius: 22, padding: "22px 24px", overflowX: "auto" }}>
        <span className="ck-mono" style={{ display: "block", fontSize: 12, letterSpacing: ".08em", color: "rgba(255,255,255,.6)", marginBottom: 12 }}>EXEMPLO · EVENTO ENVIADO PELO SERVIDOR</span>
        <pre className="ck-mono" style={{ margin: 0, fontSize: 14, lineHeight: 1.7, whiteSpace: "pre" }}>{`"event_name": "Purchase",
"event_id": "pedido-1234",
"event_time": 1793800000,
"action_source": "website",
"user_data": { em: [sha256(email)], ph: [sha256(telefone)] }`}</pre>
        <span className="ck-mono" style={{ display: "block", fontSize: 12, color: "#8BE3B4", marginTop: 12 }}>↳ o pixel envia o mesmo Purchase com eventID: &quot;pedido-1234&quot;</span>
      </div>
      <div style={{ marginTop: 22, display: "flex", gap: 14, background: "#FFDCC7", borderRadius: 20, padding: "18px 20px" }}>
        <span style={{ width: 28, height: 28, borderRadius: "50%", background: "#FE5C02", border: "1.5px solid #010E25", display: "flex", alignItems: "center", justifyContent: "center", flex: "none", fontWeight: 700 }}>!</span>
        <p style={{ margin: 0 }}><strong>Atenção:</strong> se os IDs não coincidirem, você verá mais conversões do que as reais e suas decisões serão baseadas em números inflados.</p>
      </div>

      <h2 id="qualidade">Quais dados enviar: a qualidade de correspondência</h2>
      <p>Um evento chegar não significa que ele sirva. A Meta precisa reconhecer quem comprou, e para isso usa os dados do cliente enviados com cada evento. O Gerenciador de Eventos resume isso na <strong>qualidade de correspondência de eventos</strong>, uma pontuação de 1 a 10. A Meta recomenda buscar <strong>6 ou mais</strong>.</p>
      <ul className="ck-bul">
        <li><strong>E-mail e telefone</strong>, normalizados e criptografados com SHA-256. São os que mais contam.</li>
        <li><strong>external_id</strong>: o ID do cliente no seu sistema, também criptografado.</li>
        <li><strong>fbp e fbc</strong>: os identificadores do navegador e do clique no anúncio, lidos dos cookies da Meta.</li>
        <li><strong>IP e navegador</strong> do cliente, obrigatórios para eventos do site.</li>
      </ul>

      <h2 id="fora-do-site">E as vendas fechadas pelo WhatsApp ou no CRM?</h2>
      <p>Essa é a grande vantagem da API em relação ao pixel: ela pode enviar vendas que nunca passam pelo seu site. Uma venda fechada pelo WhatsApp, por telefone ou na loja física é enviada como evento offline ou pela API de Conversões para mensagens comerciais. Explicamos o passo a passo em <Link href="/blog/conversiones-offline-meta">conversões offline na Meta</Link> (em espanhol).</p>

      <h2 id="verificar">Como verificar se funciona</h2>
      <ul className="ck-bul">
        <li><strong>Teste de eventos:</strong> no Gerenciador de Eventos, use um código de teste e confirme que chegam os eventos do navegador e do servidor.</li>
        <li><strong>Desduplicação:</strong> no detalhe de cada evento, verifique se os eventos do navegador e do servidor estão sendo desduplicados.</li>
        <li><strong>Qualidade de correspondência:</strong> quanto mais dados úteis do cliente você enviar, melhor a pontuação e a otimização.</li>
      </ul>

      <div style={{ marginTop: 48, background: "#010E25", color: "#fff", borderRadius: 30, padding: "clamp(24px, 4vw, 40px)", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 24 }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 8, maxWidth: 440 }}>
          <span className="ck-hand" style={{ fontSize: 28, color: "#FFDCC7" }}>muito passo técnico?</span>
          <h3 style={{ margin: 0, fontSize: 28, color: "#fff" }}>Nós configuramos para você: pixel, API, desduplicação e teste.</h3>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
          <Link className="ck-btn ck-btn-primary on-dark" href="/servicios/configuracion-api-de-conversiones">Ver o serviço ↗</Link>
          <a className="ck-btn ck-btn-wa" href={waLink("Olá, quero configurar a API de Conversões da Meta")} target="_blank" rel="noopener noreferrer"><span className="ck-dot" />Perguntar</a>
        </div>
      </div>

      <h2 id="faq">Perguntas frequentes</h2>
      <div style={{ marginTop: 12 }}>
        {FAQS.map((f, i) => (
          <details key={f.q} className="ck-faq" open={i === 0}>
            <summary>{f.q}<span className="ck-plus" aria-hidden="true"><svg viewBox="0 0 24 24" width={16} height={16} fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round"><path d="M12 5v14M5 12h14" /></svg></span></summary>
            <p style={{ margin: 0 }}>{f.a}</p>
          </details>
        ))}
      </div>
    </div>
  )
}
