export function TBA({ text = 'To be announced soon.', className }: { text?: string; className?: string }) {
  return <p className={className ?? 'py-12 text-lg text-gray-500 italic'}>{text}</p>
}
