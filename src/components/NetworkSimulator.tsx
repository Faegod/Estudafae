import { useState, type ReactNode } from "react";
import { Choice, Range, Result } from "./SimulationControls";
import {
  association,
  encapsulate,
  firstByte,
  frames,
  hypotheses,
  ipv4Plan,
  ipv6Plan,
  nextHop,
  routes,
  sessions,
  switchTrace,
  tickets,
  triage,
  type Frame,
  type Hypothesis,
} from "./networkModels";

function Evidence({ rows }: { rows: [string, ReactNode][] }) {
  return (
    <dl className="net-evidence">
      {rows.map(([label, value]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}

function Packet() {
  const [transport, choose] = useState<"TCP" | "UDP">("TCP");
  const [bytes, change] = useState(100);
  const [rate, speed] = useState("100");
  const packet = encapsulate(bytes, transport, Number(rate));
  return (
    <>
      <p>
        Preveja o tamanho de um quadro com 1 B de dados. Troque TCP por UDP. Por
        que o quadro pequeno pode ter o mesmo tamanho nos dois casos?
      </p>
      <div className="sm-flex">
        <Choice
          label="Transporte"
          options={["TCP", "UDP"] as const}
          current={transport}
          set={choose}
        />
        <Choice
          label="Enlace (Mb/s)"
          options={["10", "100", "1000"]}
          current={rate}
          set={speed}
        />
      </div>
      <Range
        label="Dados da aplicação"
        unit="B"
        n={bytes}
        max={1460}
        set={change}
      />
      <div className="sm-flex">
        {[1, 100, 1460].map((n) => (
          <button
            key={n}
            className="sm-key"
            aria-pressed={n === bytes}
            onClick={() => change(n)}
          >
            {n} B
          </button>
        ))}
      </div>
      <Evidence
        rows={[
          [
            transport === "TCP" ? "Segmento TCP" : "Datagrama UDP",
            `${bytes} + ${packet.header} = ${packet.unit} B`,
          ],
          ["Pacote IPv4", `${packet.unit} + 20 = ${packet.packet} B`],
          [
            "Quadro Ethernet",
            `14 + ${packet.packet} + ${packet.padding} + 4 = ${packet.frame} B`,
          ],
          ["Bits do quadro", `${packet.frame} × 8 = ${packet.bits} bits`],
        ]}
      />
      <Result>
        <b>
          {packet.frame} B em {packet.micros.toLocaleString("pt-BR")} µs.
        </b>{" "}
        {packet.padding
          ? `O pacote tem menos de 46 B. O enlace acrescenta ${packet.padding} B de preenchimento antes do FCS.`
          : "O pacote já ocupa pelo menos 46 B, dispensando preenchimento."}{" "}
        A taxa de {rate} Mb/s equivale a {rate} bits por microssegundo.
      </Result>
      <p>
        Uma unidade de transporte em IPv4 sem opções, MTU de 1.500 B e Ethernet
        II sem tag. O controle limita os dados ao máximo comum para os dois
        transportes. Só conta a serialização do quadro, sem preâmbulo,
        delimitador de início, intervalo ou propagação.
      </p>
    </>
  );
}

function Bridge() {
  const [wifi, select] = useState<(typeof association)[number]>(association[0]);
  const [events, set] = useState<Frame[]>([]);
  const last = switchTrace(wifi, events).at(-1);
  const event = events.at(-1);
  return (
    <>
      <p>
        Envie de A para C, de C para A e de A para C outra vez. Em que momento o
        switch deixa de enviar uma cópia à porta de B?
      </p>
      <Evidence
        rows={[
          ["P1 e P2", "A e B · VLAN 10"],
          ["P3", wifi === "Na VLAN 20" ? "AP · VLAN 20" : "AP · VLAN 10"],
        ]}
      />
      <Choice
        label="Estação C no Wi-Fi"
        current={wifi}
        options={association}
        set={(v) => {
          select(v);
          set([]);
        }}
      />
      <div className="sm-flex">
        {frames.map((f) => (
          <button
            className="sm-key"
            key={f}
            aria-disabled={events.length >= 12}
            onClick={() => {
              if (events.length < 12) set([...events, f]);
            }}
          >
            {f}
          </button>
        ))}
        <button className="sm-key" onClick={() => set([])}>
          Limpar tabela
        </button>
      </div>
      <div className="sm-trace">
        {events.length ? events.join(" · ") : "Nenhum envio"}
      </div>
      {events.length >= 12 && (
        <small aria-live="polite">
          Limite de 12 envios. Limpe a tabela para continuar.
        </small>
      )}
      <Evidence
        rows={[
          [
            "VLAN/MAC → porta",
            last?.table.map(([key, p]) => key + " → " + p).join(" · ") ||
              "Tabela vazia",
          ],
          ["Entrada", last?.input ?? "Nenhuma"],
          ["Saídas", last?.outputs.join(", ") || "Nenhuma"],
        ]}
      />
      <Result>
        {!last ? (
          "O switch aprende com o MAC de origem de cada quadro recebido. Comece com A → C."
        ) : !last.input ? (
          "C está desconectada. O quadro não entrou no switch e a tabela não mudou."
        ) : (
          <>
            <b>
              {last.mode} na VLAN {last.vlan}.
            </b>{" "}
            {last.mode === "Unicast conhecido"
              ? "Destino aprendido. A cópia segue apenas pela porta registrada."
              : "O switch replica pelas outras portas da mesma VLAN."}{" "}
            {event === "A → difusão" ? "B recebe a difusão. " : ""}
            {last.delivered
              ? event === "C → A"
                ? "A recebe o quadro."
                : "C recebe o quadro."
              : wifi === "Desconectada"
                ? "A cópia chega ao AP, mas C está desconectada."
                : "A e C estão em VLANs diferentes. A ponte não as interliga."}
          </>
        )}
      </Result>
      <p>
        Uma porta por dispositivo cabeado e um ponto de acesso (AP) em ponte,
        com uma única VLAN. C associada tem autorização de tráfego. A troca de
        cenário limpa o histórico. Sem roteamento, expiração ou perdas no rádio.
      </p>
    </>
  );
}

function Subnets() {
  const [plan, select] = useState("IPv4");
  const [prefix, change] = useState(26);
  const [index, set] = useState(1);
  const [octet, choose] = useState(77);
  const [sector, selectSector] = useState("Atendimento · 50");
  const demand = sector === "Atendimento · 50" ? 50 : 24;
  const v4 = ipv4Plan(prefix, octet),
    v6 = ipv6Plan(index);
  return (
    <>
      <p>
        Um setor precisa de 50 endereços IPv4, já contando a interface do
        roteador. Qual é o menor bloco que o atende? Depois, encontre a última
        rede /64 do plano IPv6.
      </p>
      <Choice
        label="Plano"
        options={["IPv4", "IPv6"]}
        current={plan}
        set={select}
      />
      {plan === "IPv4" ? (
        <>
          <Choice
            label="Setor e demanda"
            options={["Atendimento · 50", "Arquivo · 24"]}
            current={sector}
            set={selectSector}
          />
          <Range
            label="Último octeto"
            n={octet}
            min={0}
            max={255}
            set={choose}
          />
          <div className="sm-flex">
            {[1, 33, 77].map((n) => (
              <button
                key={n}
                className="sm-key"
                aria-pressed={n === octet}
                onClick={() => choose(n)}
              >
                192.0.2.{n}
              </button>
            ))}
          </div>
          <Range
            label="Comprimento do prefixo"
            unit="bits"
            n={prefix}
            min={24}
            max={32}
            set={change}
          />
          <Evidence
            rows={[
              ["Referência", `192.0.2.${octet}/${prefix}`],
              ["Máscara", `255.255.255.${v4.mask}`],
              ["Bloco", `192.0.2.${v4.start}/${prefix}`],
              [
                "Faixa utilizável",
                v4.size === 1
                  ? `192.0.2.${octet}`
                  : `192.0.2.${v4.first} a 192.0.2.${v4.last}`,
              ],
              [
                "Difusão",
                v4.broadcast === null
                  ? "Não se aplica"
                  : `192.0.2.${v4.broadcast}`,
              ],
            ]}
          />
          <Result>
            <b>
              {v4.usable >= demand
                ? "Há capacidade para o setor."
                : "Faltam endereços."}
            </b>{" "}
            {prefix === 32 ? (
              "O /32 identifica apenas um endereço."
            ) : prefix === 31 ? (
              "Em um enlace ponto a ponto /31, os dois endereços podem identificar as pontas."
            ) : (
              <>
                Restam {32 - prefix} bits para {v4.size} endereços. Desconte
                rede e difusão. São <b>{v4.usable} utilizáveis</b>,{" "}
                {Math.abs(v4.usable - demand)}{" "}
                {v4.usable >= demand
                  ? "além do pedido"
                  : "a menos que o necessário"}
                .
              </>
            )}
          </Result>
        </>
      ) : (
        <>
          <Range
            label="Índice da sub-rede"
            n={index}
            min={0}
            max={255}
            set={set}
          />
          <Evidence
            rows={[
              ["Bloco recebido", "2001:db8:1200:ab00::/56"],
              ["Bits de sub-rede", v6.bits],
              ["Prefixo escolhido", v6.network],
              ["Último endereço", v6.last],
            ]}
          />
          <Result>
            <b>{v6.network}</b> é a rede de índice {index}. Os 8 bits entre /56
            e /64 permitem 256 redes, de ab00 a abff no quarto grupo. IPv6 não
            usa endereço de difusão.
          </Result>
        </>
      )}
      <p>
        Planos independentes com endereços de documentação. As faixas não
        consideram reservas administrativas. Compare os blocos entre si para
        detectar sobreposição. O índice IPv6 começa em zero.
      </p>
    </>
  );
}

function Routing() {
  const [target, change] = useState("198.51.100.150");
  const [off, set] = useState<number[]>([]);
  const { matches, best, hop } = nextHop(target, off);
  function toggle(n: number) {
    set(off.includes(n) ? off.filter((v) => v !== n) : [...off, n]);
  }
  return (
    <>
      <p>
        Para 198.51.100.150, qual rota vence apesar da métrica 90? Desative a
        rota /25 e preveja a próxima escolha.
      </p>
      <Choice
        label="Destino IPv4"
        current={target}
        set={change}
        options={[
          "198.51.100.150",
          "198.51.100.30",
          "198.51.100.70",
          "192.0.2.80",
          "192.0.2.90",
          "203.0.113.8",
        ]}
      />
      <div className="net-routes">
        {routes.map((r) => (
          <div key={r.prefix} data-selected={best === r}>
            <span>
              <b>
                {r.network}/{r.prefix}
              </b>
              <br />
              {r.via ? `Via ${r.via}` : "Direta"} · métrica {r.metric}
            </span>
            <span>
              {best === r
                ? "Escolhida"
                : matches.includes(r)
                  ? "Combina"
                  : off.includes(r.prefix)
                    ? "Inativa"
                    : "Fora da faixa"}
            </span>
            {r.via ? (
              <button className="sm-key" onClick={() => toggle(r.prefix)}>
                {off.includes(r.prefix) ? "Ativar" : "Desativar"} /{r.prefix}
              </button>
            ) : (
              <span>Fixa</span>
            )}
          </div>
        ))}
      </div>
      <Result>
        {best ? (
          <>
            <b>Próximo salto em {hop}.</b>{" "}
            {matches.length > 1
              ? `Entre ${matches.map((r) => "/" + r.prefix).join(", ")}, vence o prefixo mais longo. `
              : "Só uma rota ativa combina. "}
            {best.via
              ? "O quadro segue para o gateway e o destino IP permanece " +
                target +
                "."
              : "A entrega é direta ao destino no enlace local."}
          </>
        ) : (
          <>
            <b>Sem rota.</b> Nenhum prefixo ativo inclui o destino. Ative a rota
            padrão para comparar.
          </>
        )}
      </Result>
      <p>
        Host 192.0.2.77/26, uma tabela já instalada e uma interface. As métricas
        não anulam um prefixo mais específico. A escolha da rota não confirma a
        entrega.
      </p>
    </>
  );
}

function Timing() {
  const [session, change] = useState<(typeof sessions)[number]>(sessions[0]);
  const [rtt, set] = useState(40);
  const [server, work] = useState(15);
  const { stages, total } = firstByte(session, rtt, server);
  return (
    <>
      <p>
        Se o tempo de ida e volta dobrar, quanto se acrescenta à espera pelo
        primeiro byte? Compare uma conexão nova com outra já aberta.
      </p>
      <Choice
        label="Conexão HTTPS"
        options={sessions}
        current={session}
        set={change}
      />
      <div className="sm-flex">
        <Range
          label="Ida e volta (RTT)"
          unit="ms"
          min={1}
          max={200}
          n={rtt}
          set={set}
        />
        <Range
          label="Processamento"
          unit="ms"
          min={0}
          max={200}
          n={server}
          set={work}
        />
      </div>
      <div className="net-timing">
        {Object.entries(stages).map(([stage, ms]) => (
          <div key={stage}>
            <span>{stage}</span>
            <span aria-hidden="true">
              <i style={{ width: (ms * 100) / total + "%" }} />
            </span>
            <b>{ms} ms</b>
          </div>
        ))}
      </div>
      <Result>
        <b>{total} ms até o primeiro byte.</b>{" "}
        {session === "Reutilizada"
          ? "A conexão aberta dispensa DNS, TCP e TLS adicionais. Só resta um RTT para a troca HTTP, mais processamento."
          : `São três RTTs de ${rtt} ms para TCP, TLS e HTTP, mais ${server} ms no servidor. ${stages.DNS ? `A resolução DNS acrescenta ${stages.DNS} ms.` : "A resposta DNS está em cache."}`}
      </Result>
      <p>
        As barras mostram frações do total. Modelo sequencial de HTTP/1.1, TCP e
        TLS 1.3 completo, com rede já configurada. Sem perdas, retomada TLS ou
        redirecionamentos. O RTT varia só no caminho até o servidor.
      </p>
    </>
  );
}

const cases = tickets.map((_, i) => `Chamado ${i + 1}`);
function Triage() {
  const [choice, select] = useState(cases[0]!);
  const [guess, set] = useState<Hypothesis | null>(null);
  const index = cases.indexOf(choice);
  const ticket = tickets[index]!;
  const result = guess && triage(index, guess);
  return (
    <>
      <p>
        A equipe recebeu um relato de falha no portal. Qual área merece atenção
        primeiro? Procure uma evidência que descarte outra hipótese.
      </p>
      <Choice
        label="Registro sintético"
        current={choice}
        options={cases}
        set={(s) => {
          select(s);
          set(null);
        }}
      />
      <Evidence
        rows={[
          ["Ethernet", ticket.link ? "Portadora ativa" : "Sem portadora"],
          [
            "Rota ao portal",
            ticket.route === null
              ? "Sem teste"
              : ticket.route
                ? "Via 192.0.2.65"
                : "Ausente",
          ],
          [
            "DNS do portal",
            ticket.dns === null
              ? "Sem teste"
              : ticket.dns
                ? "198.51.100.12"
                : "SERVFAIL",
          ],
          [
            "Acesso pelo nome",
            ticket.http === null
              ? "Sem teste"
              : ticket.http === 200
                ? "200 · página esperada"
                : "503 · indisponível",
          ],
          ...(ticket.dns === false
            ? [
                [
                  "IP fixado, nome e TLS preservados",
                  "200 · página esperada",
                ] as [string, string],
              ]
            : []),
          ...(ticket.http === 200
            ? [["Eco ICMP ao portal", "Sem resposta"] as [string, string]]
            : []),
        ]}
      />
      <div className="sm-flex">
        {hypotheses.map((h) => (
          <button
            key={h}
            className="sm-key"
            aria-pressed={guess === h}
            onClick={() => set(h)}
          >
            {h}
          </button>
        ))}
      </div>
      <Result>
        {result ? (
          <>
            <b>
              {result.correct ? "Hipótese sustentada." : "Reveja a hipótese."}
            </b>{" "}
            {result.reason}
          </>
        ) : (
          "Escolha uma hipótese para confrontá-la com os registros."
        )}
      </Result>
      <p>
        Registros locais de um mesmo instante, sem consultas reais. “Sem teste”
        indica falta de evidência. Redija o chamado com a hipótese, o dado
        decisivo e o reteste do portal pelo nome.
      </p>
    </>
  );
}

const models: Record<string, () => ReactNode> = {
  "07": Packet,
  "08": Bridge,
  "09": Subnets,
  "10": Routing,
  "11": Timing,
  "12": Triage,
};
export function NetworkSimulator({ id }: { id: string }) {
  const [revision, reset] = useState(0);
  const Model = models[id];
  if (!Model) return null;
  return (
    <div className="net-sim">
      <Model key={id + "-" + revision} />
      <button className="btn secondary" onClick={() => reset((n) => n + 1)}>
        Reiniciar
      </button>
    </div>
  );
}
