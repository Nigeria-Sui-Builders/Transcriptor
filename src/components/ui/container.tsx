export const ContainerWrapper = ({ children }: { children: React.ReactNode }) => {
    return (
        <section className="bg-text/10 rounded-2xl shadow-xl p-8">
            {children}
        </section>
    )
}
