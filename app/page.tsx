import { Heart, Sparkles } from "lucide-react"
import Image from "next/image"

export default function GiftPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-4 overflow-hidden">
        {/* Decorative hearts */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <Heart className="absolute top-20 left-10 w-8 h-8 text-accent/20 animate-float" />
          <Heart className="absolute top-40 right-20 w-6 h-6 text-accent/30 animate-float-delayed" />
          <Heart className="absolute bottom-32 left-1/4 w-10 h-10 text-accent/20 animate-float" />
          <Sparkles className="absolute top-1/3 right-1/3 w-6 h-6 text-accent/40 animate-pulse" />
        </div>

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="mb-8 inline-block">
            <Heart className="w-20 h-20 text-accent fill-accent animate-pulse" />
          </div>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif mb-6 text-balance">
            Para Ti,
            <span className="block text-accent mt-2">Mi Amor</span>
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-12 leading-relaxed">
            Al cumplir un mes más jiji.
            Me gustaría dedicarte por este medio una palabras para describir cuanto te amo 
            y arreglar una cita especial para cerrar/comenzar el año juntos.
          </p>

          <div className="inline-flex items-center gap-2 text-sm text-muted-foreground">
            <Sparkles className="w-4 h-4 text-accent" />
            <span>Todo pensado para mi amorcito</span>
            <Sparkles className="w-4 h-4 text-accent" />
          </div>
        </div>
      </section>

      {/* Letter Section */}
      <section className="py-24 px-4 bg-card">
        <div className="max-w-3xl mx-auto">
          <div className="bg-background rounded-lg border-2 border-accent/20 p-8 md:p-12 shadow-2xl">
            <div className="flex justify-center mb-8">
              <Heart className="w-12 h-12 text-accent fill-accent" />
            </div>

            <div className="prose prose-lg max-w-none text-foreground">
              <p className="text-xl md:text-2xl font-serif text-center mb-8 text-accent">Mi Carta Para Ti</p>

              <p className="leading-relaxed mb-6">Amor mío,</p>

              <p className="leading-relaxed mb-6">
                Cada que va pasando el tiempo sigo aprendiendo a tu lado lo que es amar 
                ,sentir lo que es el amor correcto de Dios. 
                Gracias por toda tu paciencia, cada dia es una bendicion; un regalo ideal.
                Me siento muy amado con tu compañia y tus abrazos llenan el corazón con mucha calidez. 
                Por eso me gustaría que sepas que eres mi persona más especial en mi vida.
              </p>

              <p className="leading-relaxed mb-6">
                Se que esta pagina fue algo muy esperado por eso se que es mi manera de agradecerte por todo el año
                y no es una obligación es algo que quiero darte mi pequeña muestra de amor uwu. Eres mi inspiración, mi alegría y mi compañera.
                Gracias porque no quisiera que sea nadie más que tú, tu amor incondicional y 
                darme el apoyo para ser mejor; por eso me siento la persona más bendicida de todas. 

              </p>

              <p className="leading-relaxed mb-6">Te amo hoy, mañana y siempre.</p>

              <p className="text-right font-serif text-xl text-accent mt-12">Con todo mi amor ❤️</p>
            </div>
          </div>
        </div>
      </section>

      {/* Gift Reveal Section */}
      <section className="py-24 px-4 bg-background">
        <div className="max-w-4xl mx-auto text-center">
          <Sparkles className="w-16 h-16 text-accent mx-auto mb-8 animate-pulse" />

          <h2 className="text-4xl md:text-5xl font-serif mb-8 text-balance">Cita Especial</h2>

          <div className="bg-card rounded-2xl p-8 md:p-12 border-2 border-accent/30 shadow-2xl">
            <div className="aspect-video bg-muted rounded-lg mb-8 flex items-center justify-center overflow-hidden">
              <Image
                src="/artina-cafe.jpeg"
                alt="Tu regalo especial"
                width={800}
                height={600}
                className="object-cover w-full h-full"
              />
            </div>

            <p className="text-xl md:text-2xl text-muted-foreground mb-6 leading-relaxed">
              Una cita dinamica pensado para comparitr un momento único. 
              <br></br>El plan es pintar pieza de ceramica mientras merendamos uwu 
            </p>

            <p className="text-xl md:text-2xl text-muted-foreground mb-6 leading-relaxed">
            </p>

            <div className="flex flex-wrap justify-center gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Heart className="w-4 h-4 text-accent" />
                <span>Con MUCHO amor</span>
              </div>
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-accent" />
                <span>Solo para ti  </span>
              </div>
              <div className="flex items-center gap-2">
                <Heart className="w-4 h-4 text-accent" />
                <span>UwU</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 text-center border-t">
        <div className="flex items-center justify-center gap-2 text-muted-foreground">
          <Heart className="w-5 h-5 text-accent fill-accent" />
          <p>Creado con amor para mi persona más especial</p>
          <Heart className="w-5 h-5 text-accent fill-accent" />
        </div>
      </footer>
    </div>
  )
}
