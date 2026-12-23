import { apagarRascunho, lerRascunho, salvarRascunho, type Rascunho } from '../lib/formularios/rascunho';
import { ehEscolha, type Campo } from '../lib/formularios/tipos';
import { campoVisivel, validarCampo } from '../lib/formularios/validar';

interface Config {
  id: string;
  prefixo: string;
  botao: string;
  endpoint: string;
  etapas: { rotulo: string; campos: string[] }[];
  campos: Campo[];
}

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

export function iniciarFormulario(raiz: HTMLElement): void {
  const cfg = JSON.parse(raiz.querySelector('[data-config]')!.textContent!) as Config;
  const form = raiz.querySelector<HTMLFormElement>('form')!;
  const fim = raiz.querySelector<HTMLElement>('[data-fim]')!;
  const etapas = [...form.querySelectorAll<HTMLElement>('[data-etapa]')];
  const indicadores = [...form.querySelectorAll<HTMLLIElement>('.indicador li')];
  const btVoltar = form.querySelector<HTMLButtonElement>('[data-voltar]')!;
  const btAvancar = form.querySelector<HTMLButtonElement>('[data-avancar]')!;
  const btEnviar = form.querySelector<HTMLButtonElement>('[data-enviar]')!;
  const estadoRascunho = form.querySelector<HTMLElement>('[data-rascunho]')!;
  const avisos = form.querySelector<HTMLElement>('[data-avisos]')!;
  const btDescartar = form.querySelector<HTMLButtonElement>('[data-descartar]')!;
  const resumo = form.querySelector<HTMLElement>('[data-resumo]')!;
  const id = (s: string) => document.getElementById(`f-${cfg.id}-${s}`);
  const porNome = new Map(cfg.campos.map((c) => [c.nome, c]));
  const reduzir = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let inicio = Date.now();
  let atual = 0;

  const marcados = (nome: string) =>
    [...form.querySelectorAll<HTMLInputElement>(`input[name="${CSS.escape(nome)}"]:checked`)].map((i) => i.value);
  const visivel = (c: Campo) => campoVisivel(c, marcados);
  const bruto = (c: Campo): string | string[] =>
    ehEscolha(c) ? marcados(c.nome) : ((id(c.nome) as HTMLInputElement | null)?.value ?? '');
  const opcaoOutro = (c: Campo) => c.opcoes?.find((o) => o.outro);
  const textoOutro = (c: Campo) => (id(`${c.nome}_outro`) as HTMLInputElement | null)?.value.trim() ?? '';

  /** Valor legível do campo, como aparece na revisão. */
  function legivel(c: Campo): string {
    if (!visivel(c)) return '';
    if (!ehEscolha(c)) return String(bruto(c)).trim();
    const outro = opcaoOutro(c);
    return marcados(c.nome)
      .map((v) => (outro && v === outro.valor ? `Outro: ${textoOutro(c)}` : (c.opcoes?.find((o) => o.valor === v)?.titulo ?? v)))
      .join(', ');
  }

  function mostrarErro(chave: string, msg: string | null) {
    const p = id(`${chave}-err`);
    if (p) p.textContent = msg ?? '';
    const el = id(chave);
    if (el && el.tagName !== 'FIELDSET') {
      if (msg) el.setAttribute('aria-invalid', 'true');
      else el.removeAttribute('aria-invalid');
    }
    const grupo = form.querySelector(`[data-campo="${CSS.escape(chave)}"] .opcoes`);
    grupo?.querySelectorAll('input').forEach((i) => (msg ? i.setAttribute('aria-invalid', 'true') : i.removeAttribute('aria-invalid')));
  }

  /** Só troca o texto quando ele muda, para o leitor de tela não repetir o aviso a cada tecla. */
  function avisarRascunho(texto: string) {
    if (estadoRascunho.textContent !== texto) estadoRascunho.textContent = texto;
  }

  /** Valida a etapa; foca o primeiro problema. */
  function checar(i: number): boolean {
    let primeiro: HTMLElement | null = null;
    let erros = 0;
    const marcar = (chave: string, msg: string | null, foco: HTMLElement | null) => {
      mostrarErro(chave, msg);
      if (msg) erros++;
      if (msg && !primeiro) primeiro = foco;
    };
    if (etapas[i].hasAttribute('data-revisao')) {
      const aceite = id('aceite') as HTMLInputElement;
      marcar('aceite', aceite.checked ? null : 'Para enviar, é preciso concordar com o uso dos dados.', aceite);
    } else {
      for (const nome of cfg.etapas[i].campos) {
        const c = porNome.get(nome)!;
        if (!visivel(c)) continue;
        const foco = ehEscolha(c)
          ? form.querySelector<HTMLElement>(`input[name="${CSS.escape(nome)}"]`)
          : id(nome);
        marcar(nome, validarCampo(c, bruto(c)), foco);
        const outro = opcaoOutro(c);
        if (outro && marcados(nome).includes(outro.valor))
          marcar(`${nome}_outro`, textoOutro(c) ? null : 'Conte qual é.', id(`${nome}_outro`));
      }
    }
    avisos.textContent = erros === 0 ? '' : erros === 1 ? '1 campo precisa de correção.' : `${erros} campos precisam de correção.`;
    (primeiro as HTMLElement | null)?.focus();
    return !primeiro;
  }

  function atualizarVisibilidade() {
    for (const c of cfg.campos) {
      const caixa = form.querySelector<HTMLElement>(`[data-campo="${CSS.escape(c.nome)}"]`);
      if (caixa && c.mostrarSe) {
        caixa.hidden = !visivel(c);
        if (caixa.hidden) mostrarErro(c.nome, null);
      }
      const outro = opcaoOutro(c);
      const caixaOutro = form.querySelector<HTMLElement>(`[data-outro="${CSS.escape(c.nome)}"]`);
      if (outro && caixaOutro) {
        caixaOutro.hidden = !marcados(c.nome).includes(outro.valor);
        if (caixaOutro.hidden) mostrarErro(`${c.nome}_outro`, null);
      }
    }
    form.querySelectorAll<HTMLElement>('[data-contador]').forEach((s) => {
      const c = porNome.get(s.dataset.contador!)!;
      s.textContent = `${String(bruto(c)).length}/${c.max}`;
    });
  }

  function montarResumo() {
    resumo.innerHTML = cfg.etapas
      .map(
        (e, n) => `<section><header><h4>${esc(e.rotulo)}</h4><button type="button" class="editar" data-ir="${n}">Editar<span class="visualmente-oculto">: ${esc(e.rotulo)}</span></button></header><dl>${e.campos
          .map((nome) => porNome.get(nome)!)
          .filter(visivel)
          .map((c) => {
            const v = legivel(c);
            return `<div><dt>${esc(c.rotuloCurto ?? c.rotulo)}</dt><dd${v ? '' : ' class="vazio"'}>${v ? esc(v) : 'Não informado'}</dd></div>`;
          })
          .join('')}</dl></section>`,
      )
      .join('');
  }

  function mostrar(i: number, focar = true) {
    atual = i;
    etapas.forEach((s, k) => (s.hidden = k !== i));
    indicadores.forEach((li, k) => {
      const bt = li.querySelector('button')!;
      bt.disabled = k >= i;
      bt.tabIndex = k < i ? 0 : -1;
      li.toggleAttribute('data-feito', k < i);
      if (k === i) li.setAttribute('aria-current', 'step');
      else li.removeAttribute('aria-current');
    });
    const ultima = i === etapas.length - 1;
    btVoltar.hidden = i === 0;
    btAvancar.hidden = ultima;
    btEnviar.hidden = !ultima;
    if (ultima) montarResumo();
    if (focar) {
      raiz.scrollIntoView({ block: 'start', behavior: reduzir ? 'auto' : 'smooth' });
      etapas[i].querySelector<HTMLElement>('h3')!.focus({ preventScroll: true });
    }
  }

  function coletar(): Rascunho {
    const dados: Rascunho = {};
    for (const c of cfg.campos) {
      dados[c.nome] = bruto(c);
      if (opcaoOutro(c)) dados[`${c.nome}_outro`] = (id(`${c.nome}_outro`) as HTMLInputElement).value;
    }
    return dados;
  }

  function restaurar() {
    const dados = lerRascunho(cfg.id, cfg.campos);
    if (Object.keys(dados).length === 0) return;
    for (const [k, v] of Object.entries(dados)) {
      if (Array.isArray(v))
        form.querySelectorAll<HTMLInputElement>(`input[name="${CSS.escape(k)}"]`).forEach((i) => (i.checked = v.includes(i.value)));
      else {
        const el = id(k) as HTMLInputElement | null;
        if (el) el.value = v;
      }
    }
    avisarRascunho('Continuamos de onde você parou: o rascunho fica salvo só neste navegador.');
    btDescartar.hidden = false;
  }

  /** Volta o formulário ao começo, vazio e sem erros. */
  function recomecar(aviso: string) {
    form.reset();
    form.querySelectorAll('.erro').forEach((p) => (p.textContent = ''));
    form.querySelectorAll('[aria-invalid]').forEach((el) => el.removeAttribute('aria-invalid'));
    avisos.textContent = '';
    avisarRascunho(aviso);
    btDescartar.hidden = true;
    inicio = Date.now();
    atualizarVisibilidade();
    mostrar(0);
  }

  form.addEventListener('input', (e) => {
    const el = e.target as HTMLInputElement;
    if (el.name === 'aceite') return mostrarErro('aceite', null);
    const chave = el.type === 'radio' || el.type === 'checkbox' ? el.name : el.id.replace(`f-${cfg.id}-`, '');
    if (id(`${chave}-err`)?.textContent) mostrarErro(chave, null);
    atualizarVisibilidade();
    salvarRascunho(cfg.id, coletar());
    avisarRascunho('Rascunho salvo neste navegador.');
    btDescartar.hidden = false;
  });

  btAvancar.addEventListener('click', () => {
    if (checar(atual)) mostrar(atual + 1);
  });
  btDescartar.addEventListener('click', () => {
    if (!confirm('Descartar o rascunho? O que você preencheu neste formulário será apagado.')) return;
    apagarRascunho(cfg.id);
    recomecar('Rascunho descartado.');
  });
  btVoltar.addEventListener('click', () => mostrar(atual - 1));
  form.addEventListener('click', (e) => {
    const alvo = (e.target as HTMLElement).closest<HTMLElement>('[data-ir]');
    if (alvo && Number(alvo.dataset.ir) < atual) mostrar(Number(alvo.dataset.ir));
  });
  // Enter num campo de texto avança em vez de enviar.
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (atual < etapas.length - 1) {
      if (checar(atual)) mostrar(atual + 1);
      return;
    }
    if (!checar(atual)) return;
    btEnviar.disabled = true;
    let protocolo = `${cfg.prefixo}-${new Date().getFullYear()}-0000`;
    let aviso = 'Demonstração: nada foi enviado. Nesta versão o formulário não grava dados nem manda e-mails.';
    if (cfg.endpoint) {
      // Envio real (desligado nesta demonstração: ENDPOINT vazio em src/config.ts).
      try {
        const corpo = new URLSearchParams({ form: cfg.id, aceite: 'Concordo', tempo: String(Date.now() - inicio), site: '' });
        for (const c of cfg.campos) corpo.append(c.nome, legivel(c));
        const r = await (await fetch(cfg.endpoint, { method: 'POST', body: corpo })).json();
        if (!r.ok) throw new Error(r.erro);
        protocolo = r.protocolo;
        aviso = 'Enviamos uma confirmação para o seu e-mail.';
      } catch {
        btEnviar.disabled = false;
        avisarRascunho('Não conseguimos enviar agora. Verifique sua conexão e tente de novo: seus dados continuam aqui.');
        return;
      }
    }
    btEnviar.disabled = false;
    apagarRascunho(cfg.id);
    fim.querySelector('[data-protocolo]')!.textContent = protocolo;
    fim.querySelector('[data-aviso-envio]')!.textContent = aviso;
    form.hidden = true;
    fim.hidden = false;
    raiz.scrollIntoView({ block: 'start', behavior: reduzir ? 'auto' : 'smooth' });
    fim.querySelector<HTMLElement>('h3')!.focus({ preventScroll: true });
  });

  fim.querySelector('[data-copiar]')!.addEventListener('click', async (e) => {
    const bt = e.currentTarget as HTMLButtonElement;
    try {
      await navigator.clipboard.writeText(fim.querySelector('[data-protocolo]')!.textContent ?? '');
      bt.textContent = 'Copiado';
    } catch {
      bt.textContent = 'Selecione e copie';
    }
    setTimeout(() => (bt.textContent = 'Copiar'), 2000);
  });

  fim.querySelector('[data-outro-envio]')!.addEventListener('click', () => {
    fim.hidden = true;
    form.hidden = false;
    recomecar('');
  });

  restaurar();
  atualizarVisibilidade();
  mostrar(0, false);
}
