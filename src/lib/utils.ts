/** Concatena classes ignorando valores falsos. */
export function cn(...classes: (string | false | null | undefined)[]): string {
  return classes.filter(Boolean).join(' ');
}

/** Converte "(11) 9 9999-9999" em "11999999999". */
export function onlyDigits(value: string): string {
  return value.replace(/\D/g, '');
}

/** Máscara progressiva de telefone brasileiro, fixo ou celular. */
export function maskPhone(value: string): string {
  const d = onlyDigits(value).slice(0, 11);
  if (d.length <= 2) return d;
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
}

/** Validação de e-mail suficiente para formulário de contato. */
export function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(value.trim());
}

/** Rolagem até um elemento respeitando a altura do cabeçalho fixo. */
export function scrollToId(id: string, reducedMotion = false): void {
  const el = document.getElementById(id);
  if (!el) return;
  const header = document.querySelector('header[data-site-header]');
  const offset = (header?.getBoundingClientRect().height ?? 72) + 16;
  const top = el.getBoundingClientRect().top + window.scrollY - offset;
  window.scrollTo({ top, behavior: reducedMotion ? 'auto' : 'smooth' });
}
