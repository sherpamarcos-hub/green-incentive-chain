import type { SectorId } from "@/lib/sectors";

export function RestrictedContent({ id }: { id: SectorId }) {
  switch (id) {
    case "whitepaper":
      return (
        <div className="space-y-5 text-slate-700 leading-relaxed">
          <p className="font-semibold text-slate-900">Fundamentação técnica — referência conceitual v2.2</p>
          <p>O Programa ETT propõe organizar evidências e registrar a trajetória de práticas produtivas socioambientais. Busca reduzir barreiras de comprovação; custos, viabilidade e capacidade de verificação ainda exigem estudo.</p>
          <h3 className="text-lg font-bold text-slate-900">Evidências e limites</h3>
          <p>NF-e, Nota de Produtor Rural e outros registros podem integrar a análise. Uma nota comprova uma operação documental, não necessariamente a execução da prática ou seu impacto. Evidências complementares, amostragem e acesso a bases dependem de avaliação técnica e autorização.</p>
          <p>Menções históricas a Oxford/Leiden e estimativas de danos ambientais precisam de confirmação na fonte primária antes de apresentação externa. Não se ratificam aqui periódico, valores ou conclusões dessas referências.</p>
          <h3 className="text-lg font-bold text-slate-900">Núcleo conceitual</h3>
          <p>O Espelho é trajetória, não saldo, moeda, crédito negociável ou meio de pagamento. Seu uso não apaga o histórico nem permite reconhecer novamente a mesma ação. Correções devem preservar rastreabilidade, sem prometer inviolabilidade absoluta.</p>
          <h3 className="text-lg font-bold text-slate-900">Desenho institucional em estudo</h3>
          <p>Grupos acadêmicos fazem análise independente. Futuros GTs locais, participantes, competências, recursos e eventual piloto dependem de acordos próprios. Citar SEFAZ, extensão rural, universidade ou SeloVerde MG não comprova parceria ou integração.</p>
          <p>Não substitui certificação, licença ou obrigação legal. Não há orçamento, gratuidade, prazo de piloto ou benefício institucional garantido. Dados individuais não serão divulgados automaticamente.</p>
        </div>
      );
    case "pcp":
      return (
        <div className="space-y-5 text-slate-700 leading-relaxed">
          <h3 className="text-lg font-bold text-slate-900">PCP — hipótese metodológica em estudo</h3>
          <p>PCP é a denominação de uma hipótese técnica para organizar evidências e examinar a consistência da trajetória produtiva. Não é unidade de troca, saldo acumulável nem fórmula nacional obrigatória.</p>
          <h3 className="text-lg font-bold text-slate-900">Fontes, variáveis e categorias</h3>
          <p>O grupo de estudos e futuros GTs examinarão funcionamento, documentos fiscais, evidências complementares, unidades, pesos, frequência e critérios. Água, solo, energia, embalagens e aspectos sociais são categorias iniciais possíveis; outras realidades podem exigir novas categorias.</p>
          <p>Uma NF não basta para comprovar execução ou impacto. A suficiência das fontes e os custos de verificação são parte do estudo, não premissas resolvidas.</p>
          <h3 className="text-lg font-bold text-slate-900">Exemplos experimentais para teste</h3>
          <p><strong>1 PCP e 5 PCP</strong> são exemplos experimentais para teste em fórmulas e cenários. Não estabelecem equivalência monetária, conversão de custos ou valores definitivos. O grupo poderá propor outros valores e alterações com fundamentação técnica.</p>
          <h3 className="text-lg font-bold text-slate-900">Autonomia e resultados legítimos</h3>
          <p>Grupos podem propor métodos quantitativos, qualitativos ou mistos, ou concluir que os dados não sustentam uma fórmula. Adaptações devem respeitar a filosofia, o núcleo conceitual e a autoria; alterações do núcleo dependem da aprovação do proponente, sem limitar a independência das conclusões científicas.</p>
          <p>Níveis de consistência, tetos e períodos de observação são matérias a avaliar. A antiga previsão de uso após 90 dias não constitui regra vigente nem prazo de validade do reconhecimento.</p>
        </div>
      );
    case "regulamento":
      return (
        <div className="space-y-5 text-slate-700 leading-relaxed">
          <h3 className="text-lg font-bold text-slate-900">Diretrizes para futuro regulamento — não vigente</h3>
          <p>Esta referência orienta a elaboração futura de regras. Participação, verificação, recursos, custos e prazos dependem de avaliação e formalização; não se presume regulamento já adotado.</p>
          <h3 className="text-lg font-bold text-slate-900">Reconhecimento e trajetória</h3>
          <p>O Espelho registra evidências e decisões, não gera saldo disponível ou crédito resgatável. Utilização não debita nem apaga o histórico; a mesma ação não poderá ser apresentada como novo reconhecimento.</p>
          <h3 className="text-lg font-bold text-slate-900">Benefícios voluntários e contratuais</h3>
          <p>Parceiros podem considerar a trajetória segundo critérios próprios e a legislação. Não há garantia de desconto, compra, financiamento, elegibilidade ou prioridade em edital. Não se fixa equivalência monetária nem se opera liquidação ou resgate.</p>
          <p>Hipóteses de troca ou quitação não são regras do programa e exigem análise jurídica, tributária e contábil específica.</p>
          <h3 className="text-lg font-bold text-slate-900">Limites ainda sujeitos a estudo</h3>
          <p>Teto de acumulação e uso após 90 dias não são regras vigentes. Períodos de observação poderão ser propostos tecnicamente para cada realidade, sem transformar a trajetória em saldo. Sanções, prazos de exclusão e recursos exigirão proporcionalidade e formalização próprias.</p>
          <p>Consulta, cópia e distribuição dos materiais dependem de permissão direta do proponente. A adesão institucional depende de contrato próprio, não deste texto.</p>
        </div>
      );
    case "governanca":
      return (
        <div className="space-y-5 text-slate-700 leading-relaxed">
          <h3 className="text-lg font-bold text-slate-900">Governança proposta — papéis distintos</h3>
          <p>O grupo acadêmico é temporário, dedicado à análise crítica e exploratória; não é um GT-ETT institucional em operação. Futuros GTs dependerão de constituição e instrumentos próprios. Nenhuma entidade citada tem participação presumida.</p>
          <h3 className="text-lg font-bold text-slate-900">Autonomia territorial e núcleo comum</h3>
          <p>Integridade do processo, transparência dos critérios, rastreabilidade, filosofia e autoria compõem o núcleo comum. GTs podem propor variáveis, categorias e métodos fundamentados para suas realidades. Alterações do núcleo dependem da aprovação do proponente.</p>
          <h3 className="text-lg font-bold text-slate-900">Divisão de responsabilidades</h3>
          <p>O proponente preserva autoria e acompanha o conceito. Pesquisadores analisam de forma independente; profissionais e instituições habilitados respondem por avaliações técnicas dentro de suas competências; parceiros decidem sobre seus contratos. Avaliação acadêmica não implica validação técnica ou adoção institucional.</p>
          <p>Composição, quórum, recursos, conflitos de interesse e prestação de contas precisarão de definição. O GT não recebe por este documento poder público de fiscalização, autuação ou homologação de parceiros.</p>
          <h3 className="text-lg font-bold text-slate-900">Transparência, acesso e autoria</h3>
          <p>Transparência dos critérios não exige publicação integral de documentos restritos ou dados fiscais individuais. Consulta e cópia dependem de permissão direta. Pareceres pertencem a seus autores; entrega não autoriza divulgação externa, que exige consentimento expresso e créditos correspondentes.</p>
        </div>
      );
    case "riscos":
      return (
        <div className="space-y-5 text-slate-700 leading-relaxed">
          <h3 className="text-lg font-bold text-slate-900">Riscos e medidas propostas — v2.2</h3>
          <p>As medidas abaixo são propostas para avaliação, não garantias de eliminação de riscos.</p>
          <h3 className="text-lg font-bold text-slate-900">Evidência insuficiente e custos</h3>
          <p>Documentos fiscais podem comprovar apenas operações, não práticas ou impactos. Examinar evidências complementares, amostragem e custos antes de exigir instrumentos que excluam pequenos produtores.</p>
          <h3 className="text-lg font-bold text-slate-900">Fraude e dupla contagem</h3>
          <p>Uma chave fiscal única não impede todos os tipos de fraude ou reutilização. Propor identificação de ações, revisão cruzada, rastreabilidade de correções e recurso, preservando o histórico sem reconhecer novamente a mesma ação.</p>
          <h3 className="text-lg font-bold text-slate-900">Aceitação e promessas econômicas</h3>
          <p>Parceiros podem não considerar o Espelho. Não prometer descontos, crédito ou compra. Benefícios dependem de aceite voluntário, contrato e legislação; não há saldo, liquidez, resgate ou fundo de estabilização como regra.</p>
          <h3 className="text-lg font-bold text-slate-900">Risco jurídico e institucional</h3>
          <p>Não presumir acesso a bases fiscais, contratação pública, convênios, conformidade automática ou segurança jurídica absoluta. Avaliar competência, instrumentos, tratamento de dados e efeitos tributários e contábeis antes da implantação.</p>
          <h3 className="text-lg font-bold text-slate-900">Autoria, sigilo e divulgação</h3>
          <p>Permissão direta é necessária para consulta e cópia. A entrega de parecer não autoriza compartilhamento externo: obter consentimento dos autores e atribuir créditos. Aprovação conceitual não libera dados nem documentos restritos.</p>
          <h3 className="text-lg font-bold text-slate-900">Interoperabilidade e escala</h3>
          <p>Reconhecimento externo, integração com sistemas e padrões internacionais exigem estudos e acordos específicos. Não há prazo de expansão ou equivalência com certificações garantidos.</p>
        </div>
      );
  }
  return null;
}
