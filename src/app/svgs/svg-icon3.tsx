export default function Icon3({ cid }: { cid?: string }) {
  return (
    <svg className="w-auto h-3.5 block overflow-hidden max-md:invisible" data-component="icon" aria-hidden="true" fill="none" height="24" stroke="currentColor" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" data-lucide="plus" data-cid={cid}>
      <path d="M5 12h14" />
      <path d="M12 5v14" />
    </svg>
  );
}
