import type { SectorId } from "@/lib/sectors";

export function SectorContent({ id }: { id: SectorId }) {
  switch (id) {
    case "resumo":
      return (
        <div className="space-y-4 text-slate-700 leading-relaxed">
          <p>O <strong>Programa ETT — Espelho de Trajetória e Transparência</strong> propõe organizar evidências de práticas produtivas socioambientais e registrar uma trajetória verificável. É uma proposta em avaliação, não uma certificação ou operação institucional comprovada.</p>
          <p>Notas fiscais e outros documentos são fontes a testar. Uma compra documentada não comprova, sozinha, uma prática ou seu impacto. O <strong>PCP é uma hipótese metodológica</strong>: fontes, variáveis e categorias serão examinadas por grupos de estudo e, futuramente, por GTs locais.</p>
          <p>O Espelho não é saldo, unidade de troca ou meio de pagamento. Usar a trajetória em um contrato não apaga o histórico nem transforma a mesma ação em novo reconhecimento.</p>
          <p>Parceiros podem considerar o histórico em condições voluntárias e contratuais. Não há garantia de desconto, crédito, compra ou prioridade em edital. Custos e viabilidade dependem de avaliação.</p>
          <p className="text-sm text-slate-500 italic">Referência conceitual v2.2 · Consulta, cópia e distribuição dependem de permissão direta do proponente.</p>
        </div>
      );
    case "carta":
      return (
        <div className="space-y-5 text-slate-700 leading-relaxed">
          <p className="font-semibold text-slate-900">Prezado(a) Senhor(a),</p>
          <p>Apresento o <strong>Programa ETT — Espelho de Trajetória e Transparência</strong>, proposta regional de organização de evidências de práticas produtivas socioambientais, com foco inicial no Sul de Minas Gerais.</p>
          <p>O objetivo é examinar caminhos acessíveis para documentar a trajetória de produtores, cooperativas e empreendimentos. Documentos fiscais, evidências de campo e outras fontes serão avaliados quanto à suficiência, custos e limitações; não presumimos que uma nota fiscal comprove impacto ambiental.</p>
          <p>O <strong>PCP permanece hipótese metodológica</strong>. Grupos de estudo e futuros GTs locais poderão propor variáveis, categorias e métodos fundamentados para cada realidade, preservando o núcleo conceitual e a autoria. A análise é independente e não precisa concluir pela viabilidade do modelo.</p>
          <p>O Espelho registra trajetória: não é saldo ou instrumento negociável. Eventuais benefícios de parceiros são voluntários e contratuais, sem equivalência monetária fixa ou garantia de financiamento, compras ou prioridade pública.</p>
          <p>A participação de instituições, o desenho de um piloto e as condições de adesão dependem de acordo e avaliação específicos. Não se presume convênio, chancela institucional ou enquadramento jurídico já aprovado.</p>
          <p><strong>Solicito</strong> uma conversa para avaliar o interesse em estudo ou cooperação, sem compromisso de implantação. Consulta, cópia e compartilhamento dos materiais exigem minha permissão direta; esta carta não concede licença de uso.</p>
          <p className="pt-2">Atenciosamente,<br /><strong className="text-slate-900">Marcos Fernando C. dos Santos</strong><br /><span className="text-sm text-slate-500">Autor e proponente do Programa ETT · Referência conceitual v2.2</span></p>
        </div>
      );
    case "comofunciona":
      return (
        <div className="space-y-6 text-slate-700 leading-relaxed">
          <p>O fluxo proposto, ainda sujeito a estudo, tem quatro etapas:</p>
          <ol className="space-y-4 pl-5 list-decimal">
            <li><strong>Prática produtiva.</strong> Identificar a ação e seu contexto territorial, ambiental e social.</li>
            <li><strong>Evidências.</strong> Reunir documentos fiscais e, quando necessário, informações complementares autorizadas. Distinguir operação documental de execução e impacto.</li>
            <li><strong>Análise fundamentada.</strong> Examinar critérios, fontes, limitações e risco de dupla contagem. O grupo acadêmico é exploratório; futuros GTs dependerão de constituição própria.</li>
            <li><strong>Espelho de trajetória.</strong> Registrar evidências e decisões rastreáveis, sem criar saldo. Usar o histórico não o consome nem permite reconhecer a mesma ação como nova.</li>
          </ol>
          <p className="text-sm text-slate-500 italic">Métodos, custos e períodos de observação serão avaliados. Não há benefício garantido ou publicação automática de dados individuais.</p>
        </div>
      );
  }
}
