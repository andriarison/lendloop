type TwoToneTitleProps = { id: string; lead: string; rest?: string }

export function TwoToneTitle({ id, lead, rest }: TwoToneTitleProps) {
  return (
    <h2
      id={id}
      className="scroll-mt-16 text-center text-4xl font-semibold tracking-tight sm:text-5xl"
    >
      <span className="block text-balance">{lead}</span>{" "}
      {rest && (
        <span className="block text-balance text-muted-foreground">{rest}</span>
      )}
    </h2>
  )
}
