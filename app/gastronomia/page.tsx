import Image from 'next/image'
import Link from 'next/link'
import type { Metadata } from 'next'
import { site, contact } from '@/lib/content'
import { SectionHeading } from '@/components/section-heading'
import { Reveal } from '@/components/reveal'
import { ArrowRight, Sparkles } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Gastronomia Mineira & Laticínio da Fazenda',
  description: `Descubra a alta gastronomia do ${site.name}: culinária mineira de raiz no fogão a lenha, laticínio próprio com queijos e derivados de búfala frescos, café especial das Matas de Minas e ingredientes da horta orgânica em Carangola, MG.`,
}

const gastronomyHighlights = [
  {
    title: 'Café da manhã da roça & laticínio fresco',
    description:
      'Uma celebração matinal inesquecível: pão de queijo quentinho saindo do forno a lenha, queijo frescal e mozzarella de búfala produzidos na fazenda, broa de milho assada na folha de bananeira, bolos caseiros, geleias de frutas da estação, manteiga fresca e o aromático café especial das Matas de Minas coado na hora.',
    image: '/images/cafe.png',
    tag: 'Das 7h30 às 10h30',
  },
  {
    title: 'Almoço no fogão a lenha tradicional',
    description:
      'A autêntica fartura mineira em panelas de pedra-sabão e ferro fundido: feijão tropeiro com farinha artesanal da região, frango caipira ensopado com quiabo da horta e angu cremoso, leitão pururucado, costelinha suína desfiada, couve fininha rasgada na hora e arroz soltinho de fazenda.',
    image: '/images/gastronomia.png',
    tag: 'Das 12h30 às 15h30',
  },
  {
    title: 'Jantar intimista & noites de serra',
    description:
      'À noite, o salão à luz de velas e a varanda panorâmica ganham um clima aconchegante. Servimos caldos reconfortantes em cumbucas de barro, massas artesanais com molhos de tomates assados e burrata da fazenda, tábuas de queijos nobres e vinhos selecionados para acompanhar o clima fresco da serra.',
    image: '/images/momentos.png',
    tag: 'Das 19h30 às 22h00',
  },
]

export default function GastronomiaPage() {
  const waMsg = encodeURIComponent('Olá! Gostaria de saber mais sobre as experiências gastronômicas do Hotel Fazenda Búfalos.')
  const waHref = `https://wa.me/${contact.whatsapp}?text=${waMsg}`

  return (
    <main className="pt-24">
      {/* Hero */}
      <section className="relative flex min-h-[60vh] items-center overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/gastronomia.png"
            alt="Mesa farta com alta culinária mineira e queijos de búfala no Hotel Fazenda Búfalos em Carangola"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/45 to-transparent" />
        </div>
        <div className="relative z-10 mx-auto max-w-7xl px-5 md:px-8">
          <span className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.35em] text-white/70 mb-6">
            <span className="h-px w-8 bg-accent" />
            Gastronomia da Fazenda
          </span>
          <h1 className="font-serif text-4xl font-medium leading-tight text-white sm:text-5xl lg:text-6xl max-w-2xl">
            O sabor autêntico de Minas à mesa.
          </h1>
          <p className="mt-5 max-w-xl text-white/85 text-base sm:text-lg leading-relaxed">
            Ingredientes colhidos no dia, derivados frescos do nosso rebanho de búfalas e receitas centenárias preparadas com o calor do fogão a lenha.
          </p>
        </div>
      </section>

      {/* Filosofia & Humanização */}
      <section className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
        <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <SectionHeading
              eyebrow="Nossa filosofia"
              title="Da terra e do pasto direto para a sua mesa."
            />
            <div className="mt-8 space-y-5 text-muted-foreground leading-relaxed text-base">
              <p>
                Nossa cozinha segue o ritmo natural do campo e o respeito à terra. Praticamos o conceito <em>farm-to-table</em> genuíno: o leite fresco de búfala é ordenhado na primeira hora da manhã para a produção das nossas mozzarellas e burratas; as verduras, legumes e ervas aromáticas saem da nossa horta orgânica irrigada com água de nascente; e os ovos caipiras vêm direto do galinheiro da propriedade.
              </p>
              <p>
                No comando dos fogões a lenha e das panelas de ferro e pedra-sabão está <strong>Dona Zulmira</strong>, cozinheira nata e guardiã das memórias culinárias da família. Ao lado de uma equipe dedicada de moradoras de Carangola, cada preparo é feito com paciência, temperos frescos pisados no pilão e o afeto inconfundível da hospitalidade mineira.
              </p>
              <p>
                O grande diferencial exclusivo que encanta nossos hóspedes é o nosso laticínio artesanal: servimos queijos de búfala de textura leve e sabor suave, perfeitamente harmonizados com a nossa <strong>Costelinha Suína Defumada com Canjiquinha e Queijo Tostado</strong> e o inesquecível <strong>Doce de Leite de Búfala em Tacho de Cobre</strong>.
              </p>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-sm bg-primary px-8 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-primary-foreground transition-all hover:bg-primary/90"
              >
                Reservar mesa ou evento gastronômico <ArrowRight className="h-4 w-4" />
              </a>
              <Link
                href="/reservas"
                className="inline-flex items-center gap-2 rounded-sm border border-border px-8 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-foreground transition-colors hover:border-accent hover:text-accent"
              >
                Hospedar-se na fazenda
              </Link>
            </div>
          </Reveal>

          <Reveal delay={150}>
            <div className="grid grid-cols-2 gap-4">
              <div className="relative aspect-square overflow-hidden rounded-lg col-span-2">
                <Image
                  src="/images/cafe.png"
                  alt="Café da manhã da fazenda com queijos de búfala e broa mineira"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="relative aspect-square overflow-hidden rounded-lg">
                <Image
                  src="/images/gastronomia.png"
                  alt="Panelas de barro e comida mineira no fogão a lenha"
                  fill
                  sizes="25vw"
                  className="object-cover"
                />
              </div>
              <div className="relative aspect-square overflow-hidden rounded-lg">
                <Image
                  src="/images/momentos.png"
                  alt="Jantar acolhedor na fazenda à noite"
                  fill
                  sizes="25vw"
                  className="object-cover"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Jornada Visual e Refeições */}
      <section className="bg-secondary/30 py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <SectionHeading
            eyebrow="A experiência gastronômica"
            title="O ciclo do sabor em cada momento."
            description="Como transformamos ingredientes puros em momentos memoráveis ao longo de todo o dia."
            align="center"
            className="mb-14"
          />

          {/* Jornada visual */}
          <Reveal>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16 max-w-4xl mx-auto">
              {[
                { step: '01', title: 'Ingredientes', desc: 'Horta orgânica, nascentes puras e laticínio próprio.' },
                { step: '02', title: 'Preparo Lento', desc: 'Fogão a lenha, pilão de pedra e panelas centenárias.' },
                { step: '03', title: 'À Mesa', desc: 'Apresentação refinada com a generosidade mineira.' },
                { step: '04', title: 'Memória', desc: 'Sabores que reconectam você às melhores recordações.' },
              ].map((item) => (
                <div key={item.step} className="rounded-lg border border-border bg-card p-5 text-center">
                  <span className="font-serif text-2xl text-accent font-semibold">{item.step}</span>
                  <h4 className="mt-2 font-serif text-lg text-foreground">{item.title}</h4>
                  <p className="mt-1 text-xs text-muted-foreground leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Destaques das Refeições */}
          <div className="space-y-12">
            {gastronomyHighlights.map((item, i) => (
              <Reveal key={item.title} delay={i * 80}>
                <div
                  className={`grid gap-10 lg:grid-cols-2 lg:items-center rounded-xl border border-border bg-card p-6 md:p-8 ${
                    i % 2 !== 0 ? 'lg:[&>*:first-child]:order-2' : ''
                  }`}
                >
                  <div className="relative aspect-[16/10] overflow-hidden rounded-lg">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover transition-transform duration-700 hover:scale-105"
                    />
                    <span className="absolute top-4 left-4 rounded-full bg-accent px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-accent-foreground shadow-md">
                      {item.tag}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-serif text-2xl md:text-3xl text-foreground">{item.title}</h3>
                    <p className="mt-4 leading-relaxed text-muted-foreground text-sm md:text-base">
                      {item.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Produtos Artesanais da Fazenda e Região */}
      <section className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
        <SectionHeading
          eyebrow="Produtos de Origem"
          title="O melhor de Carangola e das Matas de Minas."
          description="Itens produzidos com dedicação artesanal na nossa fazenda e por mestres produtores parceiros da região."
          className="mb-14"
        />
        <Reveal>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                name: 'Mozzarella & Burrata de Búfala',
                desc: 'Massa filada fresca diariamente no laticínio da fazenda. Textura incrivelmente macia e sabor amanteigado.',
                emoji: '🧀',
              },
              {
                name: 'Café Especial Matas de Minas',
                desc: 'Grãos 100% arábica de altitude cultivados nas montanhas da Zona da Mata. Notas de chocolate e caramelo com torra artesanal.',
                emoji: '☕',
              },
              {
                name: 'Doce de Leite em Tacho de Cobre',
                desc: 'Receita tradicional elaborada com leite puro de búfala e açúcar de cana, apurado lentamente no fogo a lenha.',
                emoji: '🍯',
              },
              {
                name: 'Goiabada Cascão & Queijo Curado',
                desc: 'Goiabada cremosa da roça combinada com queijo artesanal curado em tábuas de peroba nas caves da fazenda.',
                emoji: '🍮',
              },
            ].map((p) => (
              <div
                key={p.name}
                className="rounded-lg border border-border bg-card p-6 text-center hover:shadow-md transition-shadow flex flex-col items-center"
              >
                <span className="text-4xl mb-2" aria-hidden="true">{p.emoji}</span>
                <h3 className="font-serif text-xl text-foreground">{p.name}</h3>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed flex-1">{p.desc}</p>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Banner de Experiência Gastronômica */}
        <Reveal delay={100}>
          <div className="mt-14 rounded-2xl bg-primary p-8 md:p-12 text-primary-foreground relative overflow-hidden">
            <div className="bg-grain pointer-events-none absolute inset-0 opacity-20" aria-hidden="true" />
            <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8">
              <div>
                <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-accent mb-3">
                  <Sparkles className="h-4 w-4" /> Vivência Exclusiva
                </span>
                <h3 className="font-serif text-3xl md:text-4xl">Oficina de Queijos & Café no Pôr do Sol</h3>
                <p className="mt-3 max-w-xl text-primary-foreground/80 text-sm md:text-base leading-relaxed">
                  Aprenda os segredos da fabricação dos queijos de búfala com nossos mestres queijeiros e finalize a tarde com uma degustação harmonizada com cafés especiais no Mirante da Serra.
                </p>
              </div>
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 inline-flex items-center gap-2 rounded-sm bg-accent px-8 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-accent-foreground transition-transform hover:scale-105"
              >
                Consultar programação <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </Reveal>
      </section>
    </main>
  )
}
