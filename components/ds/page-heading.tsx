interface Props {
  title: string
  subtitle?: string
}

const PageHeading = ({ title, subtitle }: Props) => {
  return (
    <>
      <h1 className="text-2xl font-semibold"> {title} </h1>
      <p className="border-border text-muted-foreground mb-6 border-b border-dashed pt-2 pb-6">
        {subtitle}
      </p>
    </>
  )
}

export default PageHeading
