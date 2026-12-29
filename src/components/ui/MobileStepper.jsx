export default function MobileStepper({ steps = [] }) {
  return (
    <>
      {steps.map((step) => (
        <div key={step.id}>{step.content}</div>
      ))}
    </>
  )
}
