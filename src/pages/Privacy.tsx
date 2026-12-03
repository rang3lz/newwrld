import { LegalPage } from './LegalPage';
import { site } from '@/config/site';

/**
 * Política de privacidade — texto base, alinhado à LGPD (Lei
 * 13.709/2018), cobrindo apenas o que este site efetivamente faz.
 *
 * ⚠️  Revise com apoio jurídico antes de publicar, e atualize se o
 *     site passar a usar analytics, pixels ou cookies de terceiros.
 */
export default function Privacy() {
  return (
    <LegalPage
      title="Política de privacidade"
      updatedAt="dezembro de 2026"
      intro={`Esta política explica quais dados a ${site.name} coleta neste site, por que os coleta e quais são os seus direitos sobre eles.`}
    >
      <section>
        <h2>1. Quem somos</h2>
        <p>
          A {site.name} é uma empresa de tecnologia, inovação, estratégia, marketing
          e soluções digitais. Este documento se aplica a este site e aos dados
          enviados por meio dele.
        </p>
      </section>

      <section>
        <h2>2. Quais dados coletamos</h2>
        <p>
          Coletamos apenas os dados que você nos fornece de forma voluntária, ao
          preencher o formulário de contato:
        </p>
        <ul>
          <li>Nome completo</li>
          <li>Nome da empresa (opcional)</li>
          <li>Número de WhatsApp</li>
          <li>Endereço de e-mail</li>
          <li>Serviço de interesse</li>
          <li>Descrição do projeto</li>
        </ul>
        <p>
          Não coletamos dados sensíveis, não exigimos cadastro e não criamos perfis
          de navegação para publicidade.
        </p>
      </section>

      <section>
        <h2>3. Para que usamos esses dados</h2>
        <p>Usamos as informações enviadas exclusivamente para:</p>
        <ul>
          <li>responder ao seu contato;</li>
          <li>entender a sua necessidade e preparar uma proposta;</li>
          <li>dar continuidade à conversa comercial que você iniciou.</li>
        </ul>
        <p>
          <strong>Não vendemos, alugamos nem compartilhamos</strong> seus dados com
          terceiros para fins comerciais.
        </p>
      </section>

      <section>
        <h2>4. Base legal</h2>
        <p>
          O tratamento se apoia no seu consentimento, manifestado ao enviar o
          formulário, e no legítimo interesse de responder a uma solicitação
          comercial que partiu de você, nos termos da Lei Geral de Proteção de Dados
          (Lei 13.709/2018).
        </p>
      </section>

      <section>
        <h2>5. Cookies e medição</h2>
        <p>
          Este site não utiliza cookies de rastreamento publicitário. Caso
          ferramentas de medição de audiência venham a ser ativadas no futuro, esta
          política será atualizada antes da sua entrada em operação, e o aviso
          correspondente será exibido no site.
        </p>
      </section>

      <section>
        <h2>6. Por quanto tempo guardamos</h2>
        <p>
          Mantemos os dados de contato pelo tempo necessário ao atendimento da sua
          solicitação e ao cumprimento de obrigações legais aplicáveis. Encerrada
          essa finalidade, os dados são eliminados.
        </p>
      </section>

      <section>
        <h2>7. Seus direitos</h2>
        <p>Você pode, a qualquer momento, solicitar:</p>
        <ul>
          <li>confirmação de que tratamos os seus dados;</li>
          <li>acesso aos dados que mantemos sobre você;</li>
          <li>correção de dados incompletos ou desatualizados;</li>
          <li>anonimização, bloqueio ou eliminação de dados;</li>
          <li>revogação do consentimento dado anteriormente.</li>
        </ul>
      </section>

      <section>
        <h2>8. Segurança</h2>
        <p>
          Adotamos medidas técnicas e organizacionais razoáveis para proteger as
          informações recebidas contra acesso não autorizado, perda ou divulgação
          indevida.
        </p>
      </section>

      <section>
        <h2>9. Alterações nesta política</h2>
        <p>
          Esta política pode ser atualizada para refletir mudanças no site ou na
          legislação. A data da última atualização está indicada no topo da página.
        </p>
      </section>
    </LegalPage>
  );
}
