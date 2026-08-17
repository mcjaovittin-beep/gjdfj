import type { Metadata } from 'next'
import { site, contact } from '@/lib/content'

export const metadata: Metadata = {
  title: 'Política de Privacidade & Proteção de Dados',
  description: `Política de privacidade e proteção de dados pessoais (LGPD) do ${site.name} em Carangola, Minas Gerais.`,
}

export default function PoliticaPrivacidadePage() {
  return (
    <main className="pt-24">
      <section className="mx-auto max-w-4xl px-5 py-16 md:px-8 md:py-20">
        <span className="text-xs font-semibold uppercase tracking-[0.3em] text-accent">
          Termos e Compromissos
        </span>
        <h1 className="mt-3 font-serif text-4xl font-medium text-foreground sm:text-5xl">
          Política de Privacidade
        </h1>
        <p className="mt-4 text-sm text-muted-foreground">
          Última atualização: Agosto de 2026
        </p>

        <div className="mt-10 space-y-8 text-muted-foreground leading-relaxed text-sm md:text-base border-t border-border pt-8">
          <section>
            <h2 className="font-serif text-2xl text-foreground mb-3">1. Compromisso e Informações Coletadas</h2>
            <p>
              O {site.name} valoriza a privacidade e a segurança dos dados de seus hóspedes e visitantes. Coletamos apenas as informações estritamente necessárias para processar solicitações de reserva, prestar atendimento personalizado e melhorar a sua experiência no site:
            </p>
            <ul className="mt-3 list-disc pl-5 space-y-1.5 text-foreground/80">
              <li>Dados de contato e identificação: nome completo, telefone/WhatsApp e endereço de e-mail.</li>
              <li>Dados de estadia: datas de check-in e check-out, número de hóspedes, acomodação de preferência e solicitações especiais.</li>
              <li>Dados técnicos anônimos de navegação: tipo de dispositivo, navegador e páginas acessadas para fins estatísticos e aprimoramento contínuo.</li>
            </ul>
          </section>

          <section>
            <h2 className="font-serif text-2xl text-foreground mb-3">2. Finalidade do Uso dos Dados</h2>
            <p>
              Os dados coletados são utilizados exclusivamente para:
            </p>
            <ul className="mt-3 list-disc pl-5 space-y-1.5 text-foreground/80">
              <li>Confirmar a disponibilidade e efetivar reservas no hotel.</li>
              <li>Responder a dúvidas, orçamentos e mensagens enviadas pelo formulário ou WhatsApp.</li>
              <li>Enviar confirmações de reserva e informações úteis sobre a sua viagem a Carangola.</li>
              <li>Envio de novidades e benefícios exclusivos via newsletter (quando expressamente autorizado pelo usuário).</li>
            </ul>
          </section>

          <section>
            <h2 className="font-serif text-2xl text-foreground mb-3">3. Compartilhamento e Segurança</h2>
            <p>
              O {site.name} <strong>não vende, aluga nem compartilha</strong> dados pessoais com terceiros para fins publicitários. Os dados podem ser processados por plataformas parceiras de tecnologia e hospedagem (como provedores de e-mail e gateways de pagamento seguros), rigorosamente contratadas sob obrigações de confidencialidade e segurança da informação.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl text-foreground mb-3">4. Seus Direitos (LGPD)</h2>
            <p>
              Em conformidade com a Lei Geral de Proteção de Dados (LGPD — Lei nº 13.709/2018), você tem o direito de solicitar a qualquer momento a confirmação da existência de tratamento, o acesso, a correção de dados incompletos ou a eliminação de seus dados cadastrais de nossos registros.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl text-foreground mb-3">5. Uso de Cookies</h2>
            <p>
              Utilizamos cookies essenciais para o correto funcionamento do site, memorização de preferências de acessibilidade (como a opção de redução de animações) e análise de desempenho anônima. Você pode gerenciar ou desativar os cookies diretamente nas configurações do seu navegador de internet.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl text-foreground mb-3">6. Contato e Encarregado de Dados</h2>
            <p>
              Para dúvidas sobre esta política ou para exercer seus direitos de privacidade, entre em contato diretamente com nossa equipe:
            </p>
            <div className="mt-4 rounded-xl border border-border bg-card p-6">
              <p className="font-semibold text-foreground">{site.name}</p>
              <p className="text-sm mt-1">{contact.address}</p>
              <p className="text-sm mt-1">E-mail de privacidade: <a href={`mailto:${contact.email}`} className="text-primary font-medium hover:underline">{contact.email}</a></p>
              <p className="text-sm mt-1">WhatsApp de atendimento: <a href={`tel:${contact.phone}`} className="text-primary font-medium hover:underline">{contact.whatsappDisplay}</a></p>
            </div>
          </section>
        </div>
      </section>
    </main>
  )
}
