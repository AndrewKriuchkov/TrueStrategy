/** Makes the testing context explicit for participants in user sessions. */
export default function PrototypeBanner() {
  return (
    <div className="bg-ink text-paper">
      <div className="shell flex items-center gap-3 py-2 text-[0.75rem] tracking-wide">
        <span className="inline-block h-1.5 w-1.5 shrink-0 bg-copper" aria-hidden="true" />
        <p className="text-stone">
          Прототип для тестування структури сайту.
          <span className="hidden sm:inline">
            {' '}
            Частина цифр, кейсів і контактів — демонстраційні заповнювачі.
          </span>
        </p>
      </div>
    </div>
  )
}
