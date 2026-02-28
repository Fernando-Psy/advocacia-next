export const metadata = {
    title: "Sobre | Escritório XYZ",
    description: "Conheça nossa equipe e história."
  };

export default function Sobre() {
    return (
        <section className="container mx-auto py-12">
            <h1 className="text-4xl font-bold mb-6">Sobre Nós</h1>
            <p>
                Somos um escritório de advocacia que tem como objetivo ajudar nossos clientes a resolver seus problemas jurídicos de forma eficiente e eficaz.
            </p>
        </section>
    )
}