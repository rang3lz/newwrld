import { LegalPage } from './LegalPage';
import { site } from '@/config/site';

/**
 * Termos de uso — texto base, restrito ao uso deste site.
 *
 * ⚠️  Não substitui o contrato de prestação de serviços. Revise com
 *     apoio jurídico antes de publicar.
 */
export default function Terms() {
  return (
    <LegalPage
      title="Termos de uso"
      updatedAt="dezembro de 2026"
      intro={`Estas condições regem o acesso e o uso do site da ${site.name}. Ao navegar por ele, você concorda com os termos abaixo.`}
    >
      <section>
        <h2>1. Objeto</h2>
        <p>
          Este site tem caráter institucional e informativo. Apresenta a
          {` ${site.name}`}, suas áreas de atuação e seus canais de contato. A
          navegação é livre e não exige cadastro.
        </p>
      </section>

      <section>
        <h2>2. Conteúdo informativo</h2>
        <p>
          As informações publicadas aqui são de natureza geral e não constituem
          proposta comercial vinculante. Escopo, prazos, condições e valores de
          qualquer serviço são definidos exclusivamente em proposta formal enviada
          ao cliente.
        </p>
        <h3>Projetos apresentados</h3>
        <p>
          As peças exibidas na seção de projetos são{' '}
          <strong>conceitos demonstrativos</strong>, produzidos pela própria
          {` ${site.name}`} para ilustrar linguagem visual e escopo de trabalho. Não
          representam clientes, contratos ou resultados reais, e estão identificadas
          como tal na interface.
        </p>
        <h3>Imagens de ambiente</h3>
        <p>
          As imagens de escritório e ambiente presentes no site são peças
          publicitárias conceituais. Não retratam uma sede física da empresa.
        </p>
      </section>

      <section>
        <h2>3. Propriedade intelectual</h2>
        <p>
          A marca {site.name}, o logotipo, o símbolo, os textos, o layout, as
          imagens e o código deste site são protegidos por direitos autorais e de
          propriedade industrial. É vedada a reprodução, distribuição, modificação
          ou uso comercial sem autorização prévia e por escrito.
        </p>
      </section>

      <section>
        <h2>4. Uso adequado</h2>
        <p>Ao utilizar este site, você se compromete a não:</p>
        <ul>
          <li>
            enviar conteúdo ilícito, ofensivo ou de terceiros sem autorização;
          </li>
          <li>
            utilizar o formulário para envio de spam ou mensagens automatizadas;
          </li>
          <li>tentar obter acesso não autorizado a sistemas ou dados;</li>
          <li>empregar meios que prejudiquem o funcionamento do site.</li>
        </ul>
      </section>

      <section>
        <h2>5. Links externos</h2>
        <p>
          O site pode conter links para páginas de terceiros, como redes sociais e
          aplicativos de mensagem. Não temos controle sobre o conteúdo nem sobre as
          práticas de privacidade desses serviços, e não respondemos por eles.
        </p>
      </section>

      <section>
        <h2>6. Disponibilidade</h2>
        <p>
          Buscamos manter o site disponível e atualizado, mas ele pode ficar
          temporariamente fora do ar por manutenção, atualização ou motivos alheios
          ao nosso controle.
        </p>
      </section>

      <section>
        <h2>7. Dados pessoais</h2>
        <p>
          O tratamento dos dados enviados pelo formulário está descrito na{' '}
          <a href="/politica-de-privacidade">política de privacidade</a>, que
          integra estes termos.
        </p>
      </section>

      <section>
        <h2>8. Alterações</h2>
        <p>
          Estes termos podem ser revisados a qualquer momento. A versão vigente é
          sempre a publicada nesta página, com a data de atualização indicada no
          topo.
        </p>
      </section>

      <section>
        <h2>9. Legislação aplicável</h2>
        <p>
          Estes termos são regidos pela legislação brasileira. Eventuais
          controvérsias serão resolvidas no foro do domicílio do consumidor, quando
          aplicável.
        </p>
      </section>
    </LegalPage>
  );
}
